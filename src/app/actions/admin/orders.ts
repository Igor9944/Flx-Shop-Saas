"use server";

/**
 * FLEX SHOP — Admin order management actions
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
 * Cancel an order (admin only).
 */
export async function cancelOrderAction(orderId: string, reason?: string): Promise<ActionResult> {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Non authentifié." };

  const service = createServiceClient();

  // Get order
  const { data: order } = await service
    .from("orders")
    .select("status")
    .eq("id", orderId)
    .single();

  if (!order) return { success: false, error: "Commande introuvable." };

  const status = (order as { status?: string }).status;
  if (status === "DELIVERED" || status === "REFUNDED") {
    return { success: false, error: `Impossible d'annuler une commande ${status}.` };
  }

  const { error } = await service
    .from("orders")
    .update({
      status: "CANCELLED",
      cancellation_reason: reason ?? null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", orderId);

  if (error) return { success: false, error: error.message };

  // Notify customer
  const { data: fullOrder } = await service
    .from("orders")
    .select("customer_id")
    .eq("id", orderId)
    .single();

  if (fullOrder) {
    await service.from("notifications").insert({
      user_id: fullOrder.customer_id,
      type: "order",
      title: "Commande annulée",
      message: reason ? `Votre commande a été annulée. Raison: ${reason}` : "Votre commande a été annulée.",
      link: `/orders/${orderId}`,
    });
  }

  revalidatePath("/admin/orders");
  return { success: true };
}

/**
 * Refund an order (admin only).
 */
export async function refundOrderAction(orderId: string, reason: string): Promise<ActionResult> {
  const service = createServiceClient();

  const { data: order } = await service
    .from("orders")
    .select("status, snapshot")
    .eq("id", orderId)
    .single();

  if (!order) return { success: false, error: "Commande introuvable." };

  const status = (order as { status?: string }).status;
  if (status !== "PAID" && status !== "DELIVERED") {
    return { success: false, error: `Impossible de rembourser une commande ${status}.` };
  }

  // Create refund record
  const snapshot = (order as { snapshot?: { totalAmount?: number; currency?: string } }).snapshot;

  const { error: refundError } = await service.from("refunds").insert({
    order_id: orderId,
    amount: snapshot?.totalAmount ?? 0,
    currency_code: snapshot?.currency ?? "XOF",
    reason,
    status: "PENDING",
  });

  if (refundError) return { success: false, error: refundError.message };

  // Update order status
  await service
    .from("orders")
    .update({ status: "REFUND_PENDING", updated_at: new Date().toISOString() })
    .eq("id", orderId);

  revalidatePath("/admin/orders");
  return { success: true };
}

/**
 * Update order status (admin only).
 */
export async function updateOrderStatusAction(
  orderId: string,
  status: string
): Promise<ActionResult> {
  const service = createServiceClient();

  const { error } = await service
    .from("orders")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", orderId);

  if (error) return { success: false, error: error.message };

  revalidatePath("/admin/orders");
  revalidatePath("/orders");
  return { success: true };
}
