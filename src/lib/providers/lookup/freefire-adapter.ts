/**
 * FLEX SHOP — Free Fire player lookup adapter
 *
 * Verifies Free Fire UIDs against an external lookup API.
 * Never returns fake nicknames. Falls back to test mode when
 * no real credentials are configured.
 */
import type {
  LookupAdapter,
  LookupProviderConfig,
  LookupResult,
} from "./adapter";

export class FreeFireLookupAdapter implements LookupAdapter {
  readonly config: LookupProviderConfig;

  constructor(config: LookupProviderConfig) {
    this.config = config;
  }

  isTestMode(): boolean {
    return !this.config.apiKey;
  }

  async lookup(
    uid: string,
    game: string,
    server?: string
  ): Promise<LookupResult> {
    if (this.isTestMode()) {
      // Test mode — clearly identified, returns no nickname
      return {
        uid,
        nickname: "",
        server,
        game: "free-fire",
        found: false,
        confirmed: false,
        providerReference: `test_lookup_${uid}`,
      };
    }

    // Real Free Fire lookup API call
    // Example: https://fflookup.example.com/api/lookup?uid=XXX
    const url = new URL(`${this.config.baseUrl}/lookup`);
    url.searchParams.set("uid", uid);
    if (server) url.searchParams.set("server", server);

    try {
      const response = await fetch(url.toString(), {
        headers: {
          Authorization: `Bearer ${this.config.apiKey}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        return {
          uid,
          nickname: "",
          server,
          game: "free-fire",
          found: false,
          confirmed: false,
        };
      }

      const data = await response.json();

      // Only return nickname if the API confirms the UID exists
      if (data.found && data.nickname) {
        return {
          uid,
          nickname: data.nickname,
          server: data.server ?? server,
          game: "free-fire",
          found: true,
          confirmed: true,
          providerReference: data.reference,
        };
      }

      return {
        uid,
        nickname: "",
        server,
        game: "free-fire",
        found: false,
        confirmed: false,
      };
    } catch {
      return {
        uid,
        nickname: "",
        server,
        game: "free-fire",
        found: false,
        confirmed: false,
      };
    }
  }
}
