/**
 * FLEX SHOP — Server-only payment confirmation helper
 *
 * NOT a "use server" module: must never be directly callable from a browser.
 * Only trusted server routes (verified webhooks or the guarded dev test route)
 * may call this function.
 */
import { createServiceClient } from "@/lib/supabase/service";

export async function confirmPaymentInternal({
  paymentId,
  providerReference,
  status,
}: {
  paymentId: string;
  providerReference: string;
  status: "SUCCEEDED" | "FAILED";
}): Promise<{ success: boolean; orderId?: string; error?: string }> {
  const service = createServiceClient();

  const { data: payment, error } = await service
    .from("payments")
    .select("*, orders(*)")
    .eq("id", paymentId)
    .maybeSingle();

  if (error || !payment) {
    return { success: false, error: "Paiement introuvable." };
  }

  // Idempotency: don't process same terminal event twice
  if (payment.status === "SUCCEEDED" || payment.status === "FAILED") {
    return { success: true, orderId: payment.order_id };
  }

  const updateData: Record<string, string> = {
    status,
    provider_reference: providerReference,
  };
  if (status === "SUCCEEDED") {
    updateData.succeeded_at = new Date().toISOString();
  }

  const { error: updateError } = await service
    .from("payments")
    .update(updateData)
    .eq("id", paymentId);

  if (updateError) {
    return { success: false, error: updateError.message };
  }

  if (status === "SUCCEEDED") {
    await service
      .from("orders")
      .update({ status: "PAID" })
      .eq("id", payment.order_id);

    // Queue idempotent fulfillment job (ignore duplicate key conflict on retries)
    const idempotencyKey = `fulfill_${payment.id}`;
    await service
      .from("fulfillment_jobs")
      .upsert(
        {
          order_id: payment.order_id,
          provider_id: null,
          status: "QUEUED",
          idempotency_key: idempotencyKey,
        },
        { onConflict: "idempotency_key", ignoreDuplicates: true }
      );
  } else {
    await service
      .from("orders")
      .update({ status: "PAYMENT_FAILED" })
      .eq("id", payment.order_id);
  }

  return { success: true, orderId: payment.order_id };
}
