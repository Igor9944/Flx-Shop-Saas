/**
 * FLEX SHOP — Payment provider adapter interface
 *
 * Defines the contract for payment providers. Three distinct services:
 * - initiate: create a payment intent and return a checkout URL
 * - verify: verify a payment status (server-side, from webhook or polling)
 * - refund: refund a payment
 *
 * Test mode adapters must clearly identify themselves and never pretend
 * to be live integrations.
 */
export interface PaymentProviderConfig {
  provider: string;
  environment: "sandbox" | "production";
  secretKey?: string;
  webhookSecret?: string;
  baseUrl?: string;
}

export interface PaymentInitiationRequest {
  orderId: string;
  amount: number;
  currency: string;
  customerEmail?: string;
  customerPhone?: string;
  metadata?: Record<string, string>;
}

export interface PaymentInitiationResult {
  checkoutUrl: string;
  providerReference: string;
  testMode: boolean;
}

export interface PaymentVerificationResult {
  status: "PENDING" | "SUCCEEDED" | "FAILED" | "EXPIRED";
  providerReference: string;
  amount: number;
  currency: string;
  paidAt?: Date;
}

export interface RefundResult {
  success: boolean;
  reference?: string;
  error?: string;
}

export interface PaymentAdapter {
  config: PaymentProviderConfig;
  initiate(request: PaymentInitiationRequest): Promise<PaymentInitiationResult>;
  verify(providerReference: string): Promise<PaymentVerificationResult>;
  refund(reference: string, amount?: number): Promise<RefundResult>;
  isTestMode(): boolean;
  webhookHandler(payload: any, signature: string): Promise<{
    providerReference: string;
    status: "SUCCEEDED" | "FAILED";
    amount: number;
  }>;
}
