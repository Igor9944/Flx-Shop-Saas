/**
 * FLEX SHOP — Player lookup adapter factory
 */
import type { LookupAdapter, LookupProviderConfig } from "./adapter";
import { FreeFireLookupAdapter } from "./freefire-adapter";

export function createLookupAdapter(provider: string): LookupAdapter {
  const config: LookupProviderConfig = {
    provider,
    apiKey: process.env[`${provider.toUpperCase()}_LOOKUP_API_KEY`],
    baseUrl: process.env[`${provider.toUpperCase()}_LOOKUP_BASE_URL`],
  };

  switch (provider) {
    case "freefire":
    case "garena":
      return new FreeFireLookupAdapter(config);
    default:
      return new FreeFireLookupAdapter(config);
  }
}
