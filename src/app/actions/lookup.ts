"use server";

/**
 * FLEX SHOP — Player lookup server action
 *
 * Verifies game UIDs via external lookup APIs. Server-side only.
 * Results are stored in player_lookups for audit.
 */
import { createServerClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";
import { z } from "zod";
import { createLookupAdapter } from "@/lib/providers/lookup/factory";

const lookupSchema = z.object({
  uid: z.string().trim().regex(/^\d{4,20}$/, "UID invalide."),
  gameSlug: z.literal("free-fire"),
  region: z.string().trim().min(1, "Région requise."),
});

export type LookupInput = z.infer<typeof lookupSchema>;

interface ActionResult<T = null> {
  success: boolean;
  error?: LookupError;
  data?: T;
}

export interface LookupData {
  uid: string;
  nickname: string;
  server: string;
  game: string;
  found: boolean;
  confirmed: boolean;
}

export type LookupError =
  | "INVALID_INPUT"
  | "SERVICE_NOT_CONFIGURED"
  | "AUTH_REQUIRED"
  | "GAME_NOT_FOUND"
  | "DATABASE_ERROR"
  | "PLAYER_NOT_FOUND"
  | "UNSUPPORTED_REGION"
  | "PROVIDER_ERROR"
  | "AUDIT_FAILED";

/**
 * Look up a player UID via external API.
 */
export async function lookupPlayerAction(
  input: LookupInput
): Promise<ActionResult<LookupData>> {
  const validated = lookupSchema.safeParse(input);
  if (!validated.success) {
    return {
      success: false,
      error: "INVALID_INPUT",
    };
  }

  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    !process.env.SUPABASE_SERVICE_ROLE_KEY
  ) {
    return {
      success: false,
      error: "SERVICE_NOT_CONFIGURED",
    };
  }

  const { uid, gameSlug } = validated.data;
  const region = validated.data.region.toUpperCase();
  const supabase = await createServerClient();
  const service = createServiceClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return { success: false, error: "AUTH_REQUIRED" };
  }

  const { data: game, error: gameError } = await service
    .from("games")
    .select("id")
    .eq("slug", gameSlug)
    .maybeSingle();

  if (gameError) {
    return { success: false, error: "DATABASE_ERROR" };
  }
  if (!game) {
    return { success: false, error: "GAME_NOT_FOUND" };
  }

  const adapter = createLookupAdapter(gameSlug);
  if (adapter.isTestMode()) {
    return { success: false, error: "SERVICE_NOT_CONFIGURED" };
  }

  const result = await adapter.lookup(uid, gameSlug, region);

  const { error: auditError } = await service.from("player_lookups").insert({
    customer_id: user.id,
    provider_id: null,
    game_id: game.id,
    uid,
    server: region,
    returned_nickname: result.nickname ?? null,
    result: result.found ? "found" : "not_found",
    confirmed: result.confirmed,
  });

  if (auditError) {
    return { success: false, error: "AUDIT_FAILED" };
  }

  if (!result.found) {
    const error: LookupError =
      result.error === "not_found"
        ? "PLAYER_NOT_FOUND"
        : result.error === "unsupported_region"
          ? "UNSUPPORTED_REGION"
          : "PROVIDER_ERROR";
    return { success: false, error };
  }

  return {
    success: true,
    data: {
      uid: result.uid,
      nickname: result.nickname,
      server: result.server ?? region,
      game: result.game,
      found: result.found,
      confirmed: false,
    },
  };
}
