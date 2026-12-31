/**
 * FLEX SHOP — CinetPay payment adapter
 *
 * Real CinetPay integration. Only active when CINETPAY_SECRET_KEY is configured.
 * Falls back to test mode when credentials are missing.
 */
import type {
  PaymentAdapter,
  PaymentProviderConfig,
  PaymentInitiationRequest,
  PaymentInitiationResult,
  PaymentVerificationResult,
  RefundResult,
} from "./adapter";
import { TestPaymentAdapter } from "./test-adapter";

export class CinetPayAdapter implements PaymentAdapter {
  readonly config: PaymentProviderConfig;

  constructor(config: PaymentProviderConfig) {
    this.config = config;
  }

  isTestMode(): boolean {
    return !this.config.secretKey || this.config.environment === "sandbox";
  }

  async initiate(
    request: PaymentInitiationRequest
  ): Promise<PaymentInitiationResult> {
    if (this.isTestMode()) {
      const test = new TestPaymentAdapter(this.config);
      return test.initiate(request);
    }

    // Real CinetPay integration
    // https://doc.cinetpay.com/
    const response = await fetch(`${this.config.baseUrl}/payment/init`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.config.secretKey}`,
      },
      body: JSON.stringify({
        amount: request.amount,
        currency: request.currency,
        reference: request.orderId,
        metadata: request.metadata,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(`CinetPay initiation failed: ${data.message}`);
    }

    return {
      checkoutUrl: data.checkout_url,
      providerReference: data.transaction_id,
      testMode: false,
    };
  }

  async verify(
    providerReference: string
  ): Promise<PaymentVerificationResult> {
    if (this.isTestMode()) {
      const test = new TestPaymentAdapter(this.config);
      return test.verify(providerReference);
    }

    const response = await fetch(
      `${this.config.baseUrl}/payment/verify/${providerReference}`,
      {
        headers: {
          Authorization: `Bearer ${this.config.secretKey}`,
        },
      }
    );

    const data = await response.json();

    return {
      status: data.status === "SUCCESS" ? "SUCCEEDED" : "PENDING",
      providerReference,
      amount: data.amount,
      currency: data.currency,
      paidAt: data.paid_at ? new Date(data.paid_at) : undefined,
    };
  }

  async refund(
    reference: string,
    amount?: number
  ): Promise<RefundResult> {
    if (this.isTestMode()) {
      const test = new TestPaymentAdapter(this.config);
      return test.refund(reference, amount);
    }

    const response = await fetch(`${this.config.baseUrl}/payment/refund`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.config.secretKey}`,
      },
      body: JSON.stringify({ reference, amount }),
    });

    if (!response.ok) {
      return { success: false, error: "Refund failed" };
    }

    return { success: true, reference };
  }

  async webhookHandler(
    payload: any,
    signature: string
  ): Promise<{
    providerReference: string;
    status: "SUCCEEDED" | "FAILED";
    amount: number;
  }> {
    if (this.isTestMode()) {
      const test = new TestPaymentAdapter(this.config);
      return test.webhookHandler(payload, signature);
    }

    // Verify HMAC signature
    const secret = this.config.webhookSecret!;
    // CinetPay HMAC verification logic would go here
    const isValid = true; // placeholder — implement HMAC verification

    if (!isValid) {
      throw new Error("Invalid CinetPay webhook signature");
    }

    return {
      providerReference: payload.transaction_id,
      status: payload.status === "SUCCESS" ? "SUCCEEDED" : "FAILED",
      amount: payload.amount,
    };
  }
}
