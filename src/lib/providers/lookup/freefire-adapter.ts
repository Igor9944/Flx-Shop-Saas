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
import { FREE_FIRE_REGION_SET } from "./freefire-regions";

interface FreeFireInfoResponse {
  basicInfo?: {
    accountId?: string | number;
    nickname?: string;
    region?: string;
  };
  error_code?: string;
}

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
    const gameSlug = game || "free-fire";
    const apiKey = this.config.apiKey;
    if (!apiKey) {
      return {
        uid,
        nickname: "",
        server,
        game: gameSlug,
        found: false,
        confirmed: false,
        error: "not_configured",
      };
    }

    const region = server?.trim().toUpperCase();
    if (!region || !FREE_FIRE_REGION_SET.has(region)) {
      return {
        uid,
        nickname: "",
        server: region,
        game: gameSlug,
        found: false,
        confirmed: false,
        error: "unsupported_region",
      };
    }

    try {
      const baseUrl = new URL(this.config.baseUrl ?? "https://freefireapi.cv");
      const url = new URL("/freefireinfo/bhau", baseUrl);
      url.searchParams.set("uid", uid);
      url.searchParams.set("region", region);
      url.searchParams.set("key", apiKey);

      const response = await fetch(url, {
        signal: AbortSignal.timeout(8000),
      });

      const data = (await response.json()) as FreeFireInfoResponse;
      if (data.error_code === "NOT_FOUND") {
        return failure(uid, gameSlug, region, "not_found");
      }
      if (!response.ok) {
        return failure(uid, gameSlug, region, "provider_error");
      }
      if (!data.basicInfo) {
        return failure(uid, gameSlug, region, "provider_error");
      }

      const accountId =
        data.basicInfo.accountId === undefined
          ? ""
          : String(data.basicInfo.accountId);
      const nickname = data.basicInfo.nickname?.trim();
      const returnedRegion = data.basicInfo.region?.trim().toUpperCase();

      if (
        accountId !== uid ||
        !nickname ||
        !returnedRegion ||
        returnedRegion !== region
      ) {
        return failure(uid, gameSlug, region, "provider_error");
      }

      return {
        uid,
        nickname,
        server: region,
        game: gameSlug,
        found: true,
        confirmed: false,
        error: undefined,
      };
    } catch {
      return failure(uid, gameSlug, region, "provider_error");
    }
  }
}

function failure(
  uid: string,
  game: string,
  server: string,
  error: NonNullable<LookupResult["error"]>
): LookupResult {
  return {
    uid,
    nickname: "",
    server,
    game,
    found: false,
    confirmed: false,
    error,
  };
}
