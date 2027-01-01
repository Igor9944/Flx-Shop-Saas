"use server";

/**
 * FLEX SHOP — Admin product management actions
 */
import { createServiceClient } from "@/lib/supabase/service";
import { createServerClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const createProductSchema = z.object({
  name: z.string().min(1, "Le nom est requis."),
  slug: z.string().min(1, "Le slug est requis."),
  game_id: z.string().uuid(),
  category_id: z.string().uuid().optional(),
  type: z.enum(["DIRECT_TOPUP", "EMAIL_CODE", "SUBSCRIPTION", "PASS_OR_BUNDLE", "GAME_KEY"]),
  description: z.string().optional(),
  image_url: z.string().optional(),
  delivery_type: z.string().optional(),
  requires_uid: z.boolean().default(false),
  sort_order: z.number().default(0),
});

const updateProductSchema = createProductSchema.partial();

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;

interface ActionResult<T = null> {
  success: boolean;
  error?: string;
  data?: T;
}

/**
 * Create a new product.
 */
export async function createProductAction(input: CreateProductInput): Promise<ActionResult<string>> {
  const validated = createProductSchema.safeParse(input);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message };
  }

  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Non authentifié." };

  const service = createServiceClient();

  const { data: product, error } = await service
    .from("products")
    .insert({
      ...validated.data,
      status: "draft",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .select("id")
    .single();

  if (error || !product) {
    return { success: false, error: error?.message ?? "Erreur lors de la création." };
  }

  revalidatePath("/admin/catalog");
  return { success: true, data: product.id };
}

/**
 * Update an existing product.
 */
export async function updateProductAction(
  productId: string,
  input: UpdateProductInput
): Promise<ActionResult> {
  const validated = updateProductSchema.safeParse(input);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message };
  }

  const service = createServiceClient();

  const { error } = await service
    .from("products")
    .update({
      ...validated.data,
      updated_at: new Date().toISOString(),
    })
    .eq("id", productId);

  if (error) return { success: false, error: error.message };

  revalidatePath("/admin/catalog");
  return { success: true };
}

/**
 * Delete a product (soft delete).
 */
export async function deleteProductAction(productId: string): Promise<ActionResult> {
  const service = createServiceClient();

  // Check for active orders with this product
  const { data: activeOrders } = await service
    .from("orders")
    .select("id")
    .eq("product_id", productId)
    .neq("status", "DELIVERED")
    .neq("status", "CANCELLED")
    .neq("status", "REFUNDED");

  if (activeOrders && activeOrders.length > 0) {
    return { success: false, error: "Impossible de supprimer un produit avec des commandes actives." };
  }

  const { error } = await service
    .from("products")
    .update({ status: "deleted", updated_at: new Date().toISOString() })
    .eq("id", productId);

  if (error) return { success: false, error: error.message };

  revalidatePath("/admin/catalog");
  return { success: true };
}

/**
 * Publish a product (set status to active).
 */
export async function publishProductAction(productId: string): Promise<ActionResult> {
  const service = createServiceClient();

  const { error } = await service
    .from("products")
    .update({ status: "active", updated_at: new Date().toISOString() })
    .eq("id", productId);

  if (error) return { success: false, error: error.message };

  revalidatePath("/admin/catalog");
  revalidatePath("/games");
  return { success: true };
}
