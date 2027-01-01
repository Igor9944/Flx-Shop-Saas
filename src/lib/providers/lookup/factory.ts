/**
 * FLEX SHOP — Player lookup adapter factory
 */
import type { LookupAdapter, LookupProviderConfig } from "./adapter";
import { FreeFireLookupAdapter } from "./freefire-adapter";

export function createLookupAdapter(provider: string): LookupAdapter {
  if (provider !== "free-fire" && provider !== "freefire" && provider !== "garena") {
    throw new Error(`Unsupported lookup provider: ${provider}`);
  }

  const config: LookupProviderConfig = {
    provider: "free-fire",
    apiKey: process.env.FREEFIRE_LOOKUP_API_KEY,
    baseUrl: process.env.FREEFIRE_LOOKUP_BASE_URL ?? "https://freefireapi.cv",
  };

  return new FreeFireLookupAdapter(config);
}
