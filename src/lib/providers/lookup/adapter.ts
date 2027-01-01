/**
 * FLEX SHOP — Player lookup provider adapter interface
 *
 * Player lookup verifies that a game UID exists and returns the associated
 * nickname. This is a READ-ONLY service — it does not purchase or deliver.
 * Real external API calls only — no fake nicknames.
 */
export interface LookupProviderConfig {
  provider: string;
  apiKey?: string;
  baseUrl?: string;
}

export interface LookupResult {
  uid: string;
  nickname: string;
  server?: string;
  game: string;
  found: boolean;
  confirmed: boolean;
  error?: "not_configured" | "unsupported_region" | "not_found" | "provider_error";
  providerReference?: string;
}

export interface LookupAdapter {
  config: LookupProviderConfig;
  lookup(uid: string, game: string, server?: string): Promise<LookupResult>;
  isTestMode(): boolean;
}
