import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FreeFireLookupAdapter } from "./freefire-adapter";
import type { LookupProviderConfig } from "./adapter";

function config(overrides: Partial<LookupProviderConfig> = {}): LookupProviderConfig {
  return {
    provider: "free-fire",
    apiKey: undefined,
    baseUrl: "https://ff-lookup.example.test",
    ...overrides,
  };
}

describe("FreeFireLookupAdapter", () => {
  let originalFetch: typeof globalThis.fetch;

  beforeEach(() => {
    originalFetch = globalThis.fetch;
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.unstubAllGlobals();
  });

  describe("test mode (no API key)", () => {
    it("is clearly identified as test mode and returns no nickname", async () => {
      const adapter = new FreeFireLookupAdapter(config());
      expect(adapter.isTestMode()).toBe(true);

      const result = await adapter.lookup("123456789", "free-fire", "BR");
      expect(result.found).toBe(false);
      expect(result.confirmed).toBe(false);
      expect(result.nickname).toBe("");
      expect(result.uid).toBe("123456789");
      expect(result.game).toBe("free-fire");
      expect(result.providerReference).toBe("test_lookup_123456789");
    });

    it("never invents a nickname for unverified UIDs", async () => {
      const adapter = new FreeFireLookupAdapter(config());
      const result = await adapter.lookup("999", "free-fire");
      expect(result.nickname).toBe("");
    });
  });

  describe("live mode", () => {
    let fetchMock: ReturnType<typeof vi.fn>;

    beforeEach(() => {
      fetchMock = vi.fn();
      globalThis.fetch = fetchMock as unknown as typeof globalThis.fetch;
    });

    afterEach(() => {
      globalThis.fetch = originalFetch;
    });

    it("verifies a UID against the external API and returns the nickname", async () => {
      const adapter = new FreeFireLookupAdapter(config({ apiKey: "sk_live_123" }));
      fetchMock.mockResolvedValueOnce(
        new Response(JSON.stringify({ found: true, nickname: "PlayerOne", server: "BR", reference: "ref_1" }), { status: 200 })
      );

      const result = await adapter.lookup("123456789", "free-fire", "BR");

      expect(fetchMock).toHaveBeenCalledTimes(1);
      const [url] = fetchMock.mock.calls[0];
      expect(url.toString()).toContain("uid=123456789");
      expect(url.toString()).toContain("server=BR");

      expect(result.found).toBe(true);
      expect(result.confirmed).toBe(true);
      expect(result.nickname).toBe("PlayerOne");
      expect(result.server).toBe("BR");
      expect(result.providerReference).toBe("ref_1");
    });

    it("returns found=false when the API does not confirm the UID", async () => {
      const adapter = new FreeFireLookupAdapter(config({ apiKey: "sk_live_123" }));
      fetchMock.mockResolvedValueOnce(new Response(JSON.stringify({ found: false }), { status: 200 }));

      const result = await adapter.lookup("000", "free-fire");
      expect(result.found).toBe(false);
      expect(result.nickname).toBe("");
    });

    it("returns found=false on non-ok responses", async () => {
      const adapter = new FreeFireLookupAdapter(config({ apiKey: "sk_live_123" }));
      fetchMock.mockResolvedValueOnce(new Response("Not Found", { status: 404 }));

      const result = await adapter.lookup("000", "free-fire");
      expect(result.found).toBe(false);
      expect(result.nickname).toBe("");
    });

    it("returns found=false on network errors instead of throwing", async () => {
      const adapter = new FreeFireLookupAdapter(config({ apiKey: "sk_live_123" }));
      fetchMock.mockRejectedValueOnce(new TypeError("network down"));

      const result = await adapter.lookup("000", "free-fire");
      expect(result.found).toBe(false);
      expect(result.confirmed).toBe(false);
    });
  });
});
