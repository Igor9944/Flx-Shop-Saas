import { afterEach, describe, expect, it, vi } from "vitest";
import { TestPaymentAdapter } from "./test-adapter";
import type { PaymentProviderConfig } from "./adapter";

const config: PaymentProviderConfig = {
  provider: "test",
  environment: "sandbox",
  secretKey: undefined,
  webhookSecret: undefined,
  baseUrl: "https://example.test",
};

describe("TestPaymentAdapter", () => {
  const adapter = new TestPaymentAdapter(config);

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("cannot be created in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(() => new TestPaymentAdapter(config)).toThrow(
      "TestPaymentAdapter cannot be used in production."
    );
  });

  it("is clearly identified as test mode", () => {
    expect(adapter.isTestMode()).toBe(true);
    expect(adapter.config.environment).toBe("sandbox");
  });

  it("initiates a test payment with a fake checkout URL", async () => {
    const result = await adapter.initiate({
      orderId: "order_123",
      amount: 5000,
      currency: "XOF",
    });

    expect(result.testMode).toBe(true);
    expect(result.providerReference).toMatch(/^test_order_123_\d+$/);
    expect(result.checkoutUrl).toBe(`/api/payments/test-checkout?ref=${result.providerReference}`);
  });

  it("always reports payments as succeeded (test flows only)", async () => {
    const result = await adapter.verify("test_order_123_1");
    expect(result.status).toBe("SUCCEEDED");
    expect(result.providerReference).toBe("test_order_123_1");
    expect(result.amount).toBe(0);
    expect(result.currency).toBe("XOF");
    expect(result.paidAt).toBeInstanceOf(Date);
  });

  it("always succeeds refunds in test mode", async () => {
    const result = await adapter.refund("test_order_123_1", 2500);
    expect(result.success).toBe(true);
    expect(result.reference).toBe("test_refund_test_order_123_1");
  });

  it("handles webhooks without real signature verification", async () => {
    const result = await adapter.webhookHandler({ providerReference: "ref_1", amount: 3000 }, "sig");
    expect(result.providerReference).toBe("ref_1");
    expect(result.status).toBe("SUCCEEDED");
    expect(result.amount).toBe(3000);
  });

  it("uses defaults for missing webhook payload fields", async () => {
    const result = await adapter.webhookHandler({}, "sig");
    expect(result.providerReference).toBe("test_unknown");
    expect(result.status).toBe("SUCCEEDED");
    expect(result.amount).toBe(0);
  });
});
