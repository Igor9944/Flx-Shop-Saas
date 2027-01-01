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

  describe("configuration and input validation", () => {
    it("does not claim a lookup succeeded when the API key is missing", async () => {
      const adapter = new FreeFireLookupAdapter(config());
      expect(adapter.isTestMode()).toBe(true);

      const result = await adapter.lookup("123456789", "free-fire", "BR");
      expect(result.found).toBe(false);
      expect(result.confirmed).toBe(false);
      expect(result.nickname).toBe("");
      expect(result.error).toBe("not_configured");
    });

    it("rejects missing or undocumented regions without making an API request", async () => {
      const fetchMock = vi.fn();
      globalThis.fetch = fetchMock as unknown as typeof globalThis.fetch;
      const adapter = new FreeFireLookupAdapter(config({ apiKey: "key" }));

      const missingRegion = await adapter.lookup("123456789", "free-fire");
      const togoRegion = await adapter.lookup("123456789", "free-fire", "TG");

      expect(missingRegion.error).toBe("unsupported_region");
      expect(togoRegion.error).toBe("unsupported_region");
      expect(fetchMock).not.toHaveBeenCalled();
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

    it("uses the documented endpoint and validates the returned player identity", async () => {
      const adapter = new FreeFireLookupAdapter(config({ apiKey: "api-key" }));
      fetchMock.mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            basicInfo: {
              accountId: "123456789",
              nickname: " PlayerOne ",
              region: "BR",
            },
          }),
          { status: 200 }
        )
      );

      const result = await adapter.lookup("123456789", "free-fire", "BR");

      expect(fetchMock).toHaveBeenCalledTimes(1);
      const [url] = fetchMock.mock.calls[0];
      const requestUrl = new URL(String(url));
      expect(requestUrl.origin + requestUrl.pathname).toBe(
        "https://ff-lookup.example.test/freefireinfo/bhau"
      );
      expect(requestUrl.searchParams.get("uid")).toBe("123456789");
      expect(requestUrl.searchParams.get("region")).toBe("BR");
      expect(requestUrl.searchParams.get("key")).toBe("api-key");
      expect(result.found).toBe(true);
      expect(result.confirmed).toBe(false);
      expect(result.nickname).toBe("PlayerOne");
      expect(result.server).toBe("BR");
    });

    it("classifies an unknown UID using the documented error_code field", async () => {
      const adapter = new FreeFireLookupAdapter(config({ apiKey: "key" }));
      fetchMock.mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            error: "Player not found. Check the UID and Region.",
            error_code: "NOT_FOUND",
          }),
          { status: 404 }
        )
      );

      const result = await adapter.lookup("123456789", "free-fire", "BR");
      expect(result.found).toBe(false);
      expect(result.nickname).toBe("");
      expect(result.error).toBe("not_found");
    });

    it("rejects a response for a different UID or region, or without a region", async () => {
      const adapter = new FreeFireLookupAdapter(config({ apiKey: "key" }));
      fetchMock
        .mockResolvedValueOnce(
          new Response(
            JSON.stringify({
              basicInfo: { accountId: "999999999", nickname: "PlayerOne", region: "BR" },
            }),
            { status: 200 }
          )
        )
        .mockResolvedValueOnce(
          new Response(
            JSON.stringify({
              basicInfo: { accountId: "123456789", nickname: "PlayerOne", region: "ID" },
            }),
            { status: 200 }
          )
        )
        .mockResolvedValueOnce(
          new Response(
            JSON.stringify({
              basicInfo: { accountId: "123456789", nickname: "PlayerOne" },
            }),
            { status: 200 }
          )
        );

      const wrongUid = await adapter.lookup("123456789", "free-fire", "BR");
      const wrongRegion = await adapter.lookup("123456789", "free-fire", "BR");
      const missingRegion = await adapter.lookup("123456789", "free-fire", "BR");

      expect(wrongUid.found).toBe(false);
      expect(wrongUid.error).toBe("provider_error");
      expect(wrongRegion.found).toBe(false);
      expect(wrongRegion.error).toBe("provider_error");
      expect(missingRegion.found).toBe(false);
      expect(missingRegion.error).toBe("provider_error");
    });

    it("returns an explicit provider error for HTTP failures", async () => {
      const adapter = new FreeFireLookupAdapter(config({ apiKey: "key" }));
      fetchMock.mockResolvedValueOnce(
        new Response(
          JSON.stringify({ error: "API unavailable", error_code: "SERVER_DOWN" }),
          { status: 503 }
        )
      );

      const result = await adapter.lookup("123456789", "free-fire", "BR");
      expect(result.found).toBe(false);
      expect(result.error).toBe("provider_error");
    });

    it("returns an explicit provider error on malformed JSON and network errors", async () => {
      const adapter = new FreeFireLookupAdapter(config({ apiKey: "key" }));
      fetchMock
        .mockResolvedValueOnce(new Response("{not-json", { status: 200 }))
        .mockRejectedValueOnce(new TypeError("network down"));

      const malformed = await adapter.lookup("123456789", "free-fire", "BR");
      const networkError = await adapter.lookup("123456789", "free-fire", "BR");

      expect(malformed.error).toBe("provider_error");
      expect(networkError.error).toBe("provider_error");
      expect(networkError.confirmed).toBe(false);
    });

  });
});
