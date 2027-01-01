"use server";

/**
 * FLEX SHOP — Order server actions
 *
 * Order creation is server-side only. Orders start as DRAFT, transition to
 * PENDING_PAYMENT when a payment intent is created, and to PAID only after
 * server-side webhook confirmation (never from browser return).
 */
import { createServerClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const createOrderSchema = z.object({
  productId: z.string().uuid("ID produit invalide."),
  priceVersionId: z.string().uuid("Version de prix invalide."),
  quantity: z.number().int().min(1).default(1),
  playerId: z.string().min(1, "L'ID joueur est requis."),
  gameUsername: z.string().min(1, "Le nom d'utilisateur est requis."),
  server: z.string().optional(),
  idempotencyKey: z.string().min(1, "Clé d'idempotence requise."),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;

interface ActionResult<T = null> {
  success: boolean;
  error?: string;
  data?: T;
}

export interface OrderData {
  id: string;
  reference: string;
  status: string;
  total: number;
  currency: string;
}

/**
 * Create a new order (DRAFT) and initialize a payment intent.
 * This is the first step of the checkout flow.
 */
export async function createOrderAction(
  input: CreateOrderInput
): Promise<ActionResult<OrderData>> {
  const validated = createOrderSchema.safeParse(input);
  if (!validated.success) {
    return {
      success: false,
      error: (validated.error as any)?.issues?.[0]?.message ?? "Erreur de validation.",
    };
  }

  const {
    productId,
    priceVersionId,
    quantity,
    playerId,
    gameUsername,
    server,
    idempotencyKey,
  } = validated.data;

  const supabase = await createServerClient();
  const service = createServiceClient();

  // Get current user
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return { success: false, error: "Non authentifié." };
  }

  // Check idempotency
  const { data: existingKey } = await service
    .from("idempotency_keys")
    .select("resource_id, scope")
    .eq("key", idempotencyKey)
    .eq("scope", "order")
    .maybeSingle();

  if (existingKey) {
    const { data: existingOrder } = await service
      .from("orders")
      .select("id, reference, status, snapshot")
      .eq("id", existingKey.resource_id)
      .maybeSingle();
    if (existingOrder) {
      const existingSnapshot = existingOrder.snapshot as
        | { totalAmount?: number; currency?: string }
        | null;
      return {
        success: true,
        data: {
          id: existingOrder.id,
          reference: existingOrder.reference,
          status: existingOrder.status,
          total: existingSnapshot?.totalAmount ?? 0,
          currency: existingSnapshot?.currency ?? "XOF",
        },
      };
    }
  }

  // Fetch product and price version
  const { data: product, error: productError } = await service
    .from("products")
    .select("*, price_versions(*)")
    .eq("id", productId)
    .eq("status", "active")
    .maybeSingle();

  if (productError || !product) {
    return { success: false, error: "Produit introuvable." };
  }

  const priceVersion = (product as any).price_versions?.find(
    (pv: any) => pv.id === priceVersionId
  );
  if (!priceVersion) {
    return { success: false, error: "Version de prix introuvable." };
  }

  const unitAmount = priceVersion.public_amount;
  const totalAmount = unitAmount * quantity;
  const currency = priceVersion.currency_code;

  // Generate order reference
  const reference = `FLEX-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

  // Create order as DRAFT
  const snapshot = {
    productId,
    productName: product.name,
    productSlug: product.slug,
    quantity,
    unitAmount,
    totalAmount,
    currency,
    playerId,
    gameUsername,
    server,
    priceVersionId,
  };

  const { data: order, error: orderError } = await service
    .from("orders")
    .insert({
      reference,
      customer_id: user.id,
      country_code: "TG",
      status: "DRAFT",
      snapshot,
      idempotency_key: idempotencyKey,
    })
    .select("id, reference, status")
    .maybeSingle();

  if (orderError || !order) {
    return { success: false, error: orderError?.message ?? "Erreur de création." };
  }

  // Create order items
  const { error: itemsError } = await service.from("order_items").insert({
    order_id: order.id,
    product_id: productId,
    quantity,
    price_version_id: priceVersionId,
    unit_amount: unitAmount,
    currency_code: currency,
    product_snapshot: {
      name: product.name,
      slug: product.slug,
      type: product.type,
    },
  });

  if (itemsError) {
    // Rollback order
    await service.from("orders").delete().eq("id", order.id);
    return { success: false, error: itemsError.message };
  }

  // Record idempotency key
  await service.from("idempotency_keys").insert({
    key: idempotencyKey,
    scope: "order",
    resource_id: order.id,
    expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  });

  revalidatePath("/checkout", "layout");

  return {
    success: true,
    data: {
      id: order.id,
      reference: order.reference,
      status: order.status,
      total: totalAmount,
      currency,
    },
  };
}

