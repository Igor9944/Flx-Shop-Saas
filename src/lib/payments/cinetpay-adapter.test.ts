import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CinetPayAdapter } from "./cinetpay-adapter";
import { TestPaymentAdapter } from "./test-adapter";
import type { PaymentProviderConfig } from "./adapter";

function config(overrides: Partial<PaymentProviderConfig> = {}): PaymentProviderConfig {
  return {
    provider: "cinetpay",
    environment: "production",
    secretKey: "sk_live_123",
    webhookSecret: "whsec_123",
    baseUrl: "https://api.cinetpay.com",
    ...overrides,
  };
}

describe("CinetPayAdapter", () => {
  describe("test mode (no credentials)", () => {
    it("falls back to TestPaymentAdapter and identifies itself as test mode", async () => {
      const adapter = new CinetPayAdapter(config({ secretKey: undefined }));
      expect(adapter.isTestMode()).toBe(true);

      const initiation = await adapter.initiate({
        orderId: "order_1",
        amount: 5000,
        currency: "XOF",
      });
      expect(initiation.testMode).toBe(true);
      expect(initiation.checkoutUrl).toContain("/api/payments/test-checkout");
    });

    it("verifies through the test adapter", async () => {
      const adapter = new CinetPayAdapter(config({ secretKey: undefined }));
      const result = await adapter.verify("ref_1");
      expect(result.status).toBe("SUCCEEDED");
    });
  });

  describe("live mode", () => {
    let fetchMock: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
      fetchMock = vi.spyOn(globalThis, "fetch");
    });

    afterEach(() => {
      fetchMock.mockRestore();
    });

    it("is not in test mode when a secret key is configured", () => {
      const adapter = new CinetPayAdapter(config());
      expect(adapter.isTestMode()).toBe(false);
    });

    it("initiates a real payment via the CinetPay API", async () => {
      const adapter = new CinetPayAdapter(config());
      fetchMock.mockResolvedValueOnce(
        new Response(JSON.stringify({ checkout_url: "https://pay.cinetpay.com/xyz", transaction_id: "tx_1" }), { status: 200 })
      );

      const result = await adapter.initiate({
        orderId: "order_1",
        amount: 5000,
        currency: "XOF",
      });

      expect(fetchMock).toHaveBeenCalledTimes(1);
      const [url, init] = fetchMock.mock.calls[0];
      expect(url).toBe("https://api.cinetpay.com/payment/init");
      expect(init?.method).toBe("POST");
      expect(result.testMode).toBe(false);
      expect(result.checkoutUrl).toBe("https://pay.cinetpay.com/xyz");
      expect(result.providerReference).toBe("tx_1");
    });

    it("throws when CinetPay initiation fails", async () => {
      const adapter = new CinetPayAdapter(config());
      fetchMock.mockResolvedValueOnce(new Response(JSON.stringify({ message: "invalid amount" }), { status: 400 }));

      await expect(
        adapter.initiate({ orderId: "order_1", amount: 5000, currency: "XOF" })
      ).rejects.toThrow(/CinetPay initiation failed/);
    });

    it("verifies a payment via the CinetPay API", async () => {
      const adapter = new CinetPayAdapter(config());
      fetchMock.mockResolvedValueOnce(
        new Response(JSON.stringify({ status: "SUCCESS", amount: 5000, currency: "XOF", paid_at: "2026-01-01T00:00:00Z" }), { status: 200 })
      );

      const result = await adapter.verify("tx_1");
      expect(result.status).toBe("SUCCEEDED");
      expect(result.amount).toBe(5000);
      expect(result.currency).toBe("XOF");
      expect(result.paidAt).toEqual(new Date("2026-01-01T00:00:00Z"));
    });

    it("treats non-success statuses as pending, never succeeded", async () => {
      const adapter = new CinetPayAdapter(config());
      fetchMock.mockResolvedValueOnce(new Response(JSON.stringify({ status: "PENDING" }), { status: 200 }));

      const result = await adapter.verify("tx_1");
      expect(result.status).toBe("PENDING");
    });

    it("rejects live webhooks until signature verification is implemented", async () => {
      const adapter = new CinetPayAdapter(config());

      await expect(
        adapter.webhookHandler({ transaction_id: "tx_1", status: "SUCCESS", amount: 5000 }, "signature")
      ).rejects.toThrow("CinetPay webhook signature verification is not implemented.");
    });
  });
});

describe("TestPaymentAdapter import", () => {
  it("is exported and strictly test mode", () => {
    expect(new TestPaymentAdapter(config()).isTestMode()).toBe(true);
  });
});
