"use server";

/**
 * FLEX SHOP — Fulfillment server actions
 * Admin-side: queue, process, and track delivery jobs.
 */
import { createServiceClient } from "@/lib/supabase/service";
import { createServerClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

interface ActionResult<T = null> {
  success: boolean;
  error?: string;
  data?: T;
}

/**
 * Queue an order for fulfillment after payment confirmation.
 * Called from the payment webhook handler.
 */
export async function queueFulfillmentAction(orderId: string): Promise<ActionResult<string>> {
  const service = createServiceClient();

  // Fetch order with product and provider info
  const { data: order, error: orderError } = await service
    .from("orders")
    .select("*, order_items(*, products(*, providers(*)))")
    .eq("id", orderId)
    .single();

  if (orderError || !order) {
    return { success: false, error: "Commande introuvable." };
  }

  const status = (order as { status?: string }).status;
  if (status !== "PAID") {
    return { success: false, error: `Commande non payée (statut: ${status}).` };
  }

  // Check if a fulfillment job already exists
  const { data: existingJob } = await service
    .from("fulfillment_jobs")
    .select("id")
    .eq("order_id", orderId)
    .maybeSingle();

  if (existingJob) {
    return { success: true, data: existingJob.id };
  }

  // Get product info for provider routing
  const items = (order as { order_items?: any[] }).order_items ?? [];
  if (items.length === 0) {
    return { success: false, error: "Aucun article dans la commande." };
  }

  const firstItem = items[0];
  const product = firstItem.products;
  const provider = product?.providers;

  if (!provider) {
    return { success: false, error: "Aucun fournisseur associé à ce produit." };
  }

  // Create fulfillment job
  const jobData = {
    order_id: orderId,
    product_id: product.id,
    provider_id: provider.id,
    provider_reference: null,
    status: "QUEUED" as const,
    attempts: 0,
    snapshot: {
      player_id: (order as { snapshot?: { playerId?: string } }).snapshot?.playerId,
      game_username: (order as { snapshot?: { gameUsername?: string } }).snapshot?.gameUsername,
      server: (order as { snapshot?: { server?: string } }).snapshot?.server,
      product_slug: product.slug,
      product_type: product.type,
    },
  };

  const { data: job, error: jobError } = await service
    .from("fulfillment_jobs")
    .insert(jobData)
    .select("id")
    .single();

  if (jobError || !job) {
    return { success: false, error: jobError?.message ?? "Erreur lors de la création du job." };
  }

  // Update order status
  await service
    .from("orders")
    .update({ status: "FULFILLMENT_QUEUED" })
    .eq("id", orderId);

  revalidatePath("/admin/fulfillment");
  revalidatePath("/admin/orders");
  return { success: true, data: job.id };
}

/**
 * Process a queued fulfillment job.
 */
export async function processFulfillmentJobAction(jobId: string): Promise<ActionResult> {
  const service = createServiceClient();

  const { data: job, error } = await service
    .from("fulfillment_jobs")
    .select("*, orders!fulfillment_jobs_order_id_fkey(id, status)")
    .eq("id", jobId)
    .single();

  if (error || !job) {
    return { success: false, error: "Job introuvable." };
  }

  const status = (job as { status?: string }).status;
  if (status !== "QUEUED" && status !== "FAILED") {
    return { success: false, error: `Job non processable (statut: ${status}).` };
  }

  // Increment attempt count
  const attempts = ((job as { attempts?: number }).attempts ?? 0) + 1;

  // In test mode or without real provider credentials, mark as REVIEW_REQUIRED
  // In production, this would call the actual provider API
  const updateData: any = {
    attempts,
    updated_at: new Date().toISOString(),
  };

  // For now, mark as REVIEW_REQUIRED so admin can manually verify
  updateData.status = "REVIEW_REQUIRED";

  const { error: updateError } = await service
    .from("fulfillment_jobs")
    .update(updateData)
    .eq("id", jobId);

  if (updateError) {
    return { success: false, error: updateError.message };
  }

  revalidatePath("/admin/fulfillment");
  return { success: true };
}

/**
 * Manually mark a fulfillment job as delivered.
 */
export async function markFulfillmentDeliveredAction(jobId: string): Promise<ActionResult> {
  const service = createServiceClient();

  const { data: job } = await service
    .from("fulfillment_jobs")
    .select("order_id")
    .eq("id", jobId)
    .single();

  if (!job) {
    return { success: false, error: "Job introuvable." };
  }

  // Update job
  await service
    .from("fulfillment_jobs")
    .update({
      status: "DELIVERED",
      delivered_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", jobId);

  // Update order
  await service
    .from("orders")
    .update({ status: "DELIVERED" })
    .eq("id", job.order_id);

  // Notify customer
  const { data: order } = await service
    .from("orders")
    .select("customer_id")
    .eq("id", job.order_id)
    .single();

  if (order) {
    await service
      .from("notifications")
      .insert({
        user_id: order.customer_id,
        type: "fulfillment",
        title: "Commande livrée",
        message: `Votre commande a été livrée avec succès.`,
        link: `/orders/${job.order_id}`,
      });
  }

  revalidatePath("/admin/fulfillment");
  revalidatePath("/admin/orders");
  return { success: true };
}

/**
 * Mark a fulfillment job as failed.
 */
export async function markFulfillmentFailedAction(jobId: string, reason: string): Promise<ActionResult> {
  const service = createServiceClient();

  const { data: job } = await service
    .from("fulfillment_jobs")
    .select("order_id")
    .eq("id", jobId)
    .single();

  if (!job) {
    return { success: false, error: "Job introuvable." };
  }

  await service
    .from("fulfillment_jobs")
    .update({
      status: "FAILED",
      last_error: reason,
      updated_at: new Date().toISOString(),
    })
    .eq("id", jobId);

  await service
    .from("orders")
    .update({ status: "FULFILLMENT_FAILED" })
    .eq("id", job.order_id);

  revalidatePath("/admin/fulfillment");
  return { success: true };
}
