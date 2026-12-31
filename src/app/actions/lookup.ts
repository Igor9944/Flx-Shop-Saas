"use server";

/**
 * FLEX SHOP — Player lookup server action
 *
 * Verifies game UIDs via external lookup APIs. Server-side only.
 * Results are stored in player_lookups for audit.
 */
import { createServerClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";
import { cookies } from "next/headers";
import { z } from "zod";
import { createLookupAdapter } from "@/lib/providers/lookup/factory";

const lookupSchema = z.object({
  uid: z.string().min(1, "L'UID joueur est requis."),
  gameId: z.string().uuid("ID de jeu invalide."),
  server: z.string().optional(),
});

export type LookupInput = z.infer<typeof lookupSchema>;

interface ActionResult<T = null> {
  success: boolean;
  error?: string;
  data?: T;
}

export interface LookupData {
  uid: string;
  nickname: string;
  server?: string;
  game: string;
  found: boolean;
  confirmed: boolean;
}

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
      error: (validated.error as any)?.issues?.[0]?.message ?? "Erreur de validation.",
    };
  }

  const { uid, gameId, server } = validated.data;
  const supabase = await createServerClient();
  const service = createServiceClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return { success: false, error: "Non authentifié." };
  }

  // Fetch game
  const { data: game, error: gameError } = await service
    .from("games")
    .select("slug")
    .eq("id", gameId)
    .maybeSingle();

  if (gameError || !game) {
    return { success: false, error: "Jeu introuvable." };
  }

  // Lookup via external adapter
  const adapter = createLookupAdapter("freefire");
  const result = await adapter.lookup(uid, game.slug, server);

  // Store lookup result for audit
  await service.from("player_lookups").insert({
    customer_id: user.id,
    provider_id: null,
    game_id: gameId,
    uid,
    server: server ?? null,
    returned_nickname: result.nickname ?? null,
    result: result.found ? "found" : "not_found",
    confirmed: result.confirmed,
  });

  return {
    success: true,
    data: {
      uid: result.uid,
      nickname: result.nickname,
      server: result.server ?? undefined,
      game: result.game,
      found: result.found,
      confirmed: result.confirmed,
    },
  };
}
