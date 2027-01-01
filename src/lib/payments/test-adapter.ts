/**
 * FLEX SHOP — Test mode payment adapter
 *
 * This adapter runs when no real payment credentials are configured.
 * It CLEARLY IDENTIFIES itself as test mode and NEVER pretends to be live.
 * All payments are automatically "succeeded" for testing purposes only.
 */
import type {
  PaymentAdapter,
  PaymentProviderConfig,
  PaymentInitiationRequest,
  PaymentInitiationResult,
  PaymentVerificationResult,
  RefundResult,
} from "./adapter";

export class TestPaymentAdapter implements PaymentAdapter {
  readonly config: PaymentProviderConfig;

  constructor(config: PaymentProviderConfig) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("TestPaymentAdapter cannot be used in production.");
    }

    this.config = {
      ...config,
      environment: "sandbox",
    };
  }

  isTestMode(): boolean {
    return true;
  }

  async initiate(
    request: PaymentInitiationRequest
  ): Promise<PaymentInitiationResult> {
    // Test mode: generate a fake provider reference and a test checkout URL
    const providerReference = `test_${request.orderId}_${Date.now()}`;
    return {
      checkoutUrl: `/api/payments/test-checkout?ref=${providerReference}`,
      providerReference,
      testMode: true,
    };
  }

  async verify(
    providerReference: string
  ): Promise<PaymentVerificationResult> {
    // Test mode: always report succeeded (for testing flows only)
    return {
      status: "SUCCEEDED",
      providerReference,
      amount: 0,
      currency: "XOF",
      paidAt: new Date(),
    };
  }

  async refund(
    reference: string,
    amount?: number
  ): Promise<RefundResult> {
    // Test mode: always succeed
    return {
      success: true,
      reference: `test_refund_${reference}`,
    };
  }

  async webhookHandler(
    payload: any,
    signature: string
  ): Promise<{
    providerReference: string;
    status: "SUCCEEDED" | "FAILED";
    amount: number;
  }> {
    // Test mode: no real webhook verification
    return {
      providerReference: payload.providerReference ?? "test_unknown",
      status: "SUCCEEDED",
      amount: payload.amount ?? 0,
    };
  }
}
