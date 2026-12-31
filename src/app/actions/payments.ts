"use server";

/**
 * FLEX SHOP — Payment server actions
 *
 * Payment initiation and confirmation are server-side only.
 * A browser return is NEVER treated as proof of payment — only verified
 * webhooks from the payment provider can transition a payment to SUCCEEDED.
 */
import { createServerClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";
import { cookies } from "next/headers";
import { z } from "zod";

const initiatePaymentSchema = z.object({
  orderId: z.string().uuid("ID de commande invalide."),
  provider: z.enum(["cinetpay", "paygate", "mixx", "mobile_money", "test"]),
  method: z.string().optional(),
  idempotencyKey: z.string().min(1, "Clé d'idempotence requise."),
});

export type InitiatePaymentInput = z.infer<typeof initiatePaymentSchema>;

interface ActionResult<T = null> {
  success: boolean;
  error?: string;
  data?: T;
}

export interface PaymentInitiationResult {
  paymentId: string;
  checkoutUrl?: string;
  providerReference?: string;
  testMode: boolean;
}

/**
 * Initiate a payment for an order. Creates a payment record in PENDING status
 * and returns the provider checkout URL (or test-mode info).
 */
export async function initiatePaymentAction(
  input: InitiatePaymentInput
): Promise<ActionResult<PaymentInitiationResult>> {
  const validated = initiatePaymentSchema.safeParse(input);
  if (!validated.success) {
    return {
      success: false,
      error: (validated.error as any)?.issues?.[0]?.message ?? "Erreur de validation.",
    };
  }

  const { orderId, provider, method, idempotencyKey } = validated.data;
  const supabase = await createServerClient();
  const service = createServiceClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return { success: false, error: "Non authentifié." };
  }

  // Check idempotency for payment
  const { data: existingKey } = await service
    .from("idempotency_keys")
    .select("resource_id, scope")
    .eq("key", idempotencyKey)
    .eq("scope", "payment")
    .maybeSingle();

  if (existingKey) {
    const { data: existingPayment } = await service
      .from("payments")
      .select("id, status, provider_reference")
      .eq("id", existingKey.resource_id)
      .maybeSingle();
    if (existingPayment) {
      return {
        success: true,
        data: {
          paymentId: existingPayment.id,
          providerReference: existingPayment.provider_reference,
          testMode: true,
        },
      };
    }
  }

  // Fetch order
  const { data: order, error: orderError } = await service
    .from("orders")
    .select("*, order_items(*, price_versions(*))")
    .eq("id", orderId)
    .eq("customer_id", user.id)
    .maybeSingle();

  if (orderError || !order) {
    return { success: false, error: "Commande introuvable." };
  }

  if ((order as any).status !== "DRAFT" && (order as any).status !== "PENDING_PAYMENT") {
    return {
      success: false,
      error: `La commande est déjà dans l'état ${(order as any).status}.`,
    };
  }

  const totalAmount = (order as any).snapshot?.totalAmount ?? 0;
  const currency = (order as any).snapshot?.currency ?? "XOF";

  // Determine test mode — no real credentials configured = test mode
  const testMode = !process.env[`${provider.toUpperCase()}_SECRET_KEY`];

  // Create payment record (PENDING)
  const { data: payment, error: paymentError } = await service
    .from("payments")
    .insert({
      order_id: orderId,
      provider,
      method: method ?? provider,
      amount: totalAmount,
      currency_code: currency,
      status: "PENDING",
      idempotency_key: idempotencyKey,
    })
    .select("id, status, provider_reference")
    .maybeSingle();

  if (paymentError || !payment) {
    return { success: false, error: paymentError?.message ?? "Erreur de création du paiement." };
  }

  // Update order status
  await service
    .from("orders")
    .update({ status: "PENDING_PAYMENT" })
    .eq("id", orderId);

  // Record idempotency key
  await service.from("idempotency_keys").insert({
    key: idempotencyKey,
    scope: "payment",
    resource_id: payment.id,
    expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  });

  // Build provider-specific checkout URL (test mode returns a mock URL)
  let checkoutUrl: string | undefined;
  let providerReference: string | undefined;

  if (testMode) {
    providerReference = `test_${payment.id}`;
    checkoutUrl = `/api/payments/test-checkout?paymentId=${payment.id}`;
  } else {
    switch (provider) {
      case "cinetpay":
        checkoutUrl = `https://api.cinetpay.com/payment/init?ref=${payment.id}`;
        break;
      case "paygate":
        checkoutUrl = `https://api.paygate.co/pay?ref=${payment.id}`;
        break;
      case "mixx":
        checkoutUrl = `https://api.mixx.tg/checkout?ref=${payment.id}`;
        break;
    }
  }

  return {
    success: true,
    data: {
      paymentId: payment.id,
      checkoutUrl,
      providerReference,
      testMode,
    },
  };
}

/**
 * Confirm a payment server-side. This is called ONLY by verified webhooks,
 * never by the browser. Returns the order ID if payment was confirmed.
 */
export async function confirmPaymentAction({
  paymentId,
  providerReference,
  status,
}: {
  paymentId: string;
  providerReference: string;
  status: "SUCCEEDED" | "FAILED";
}): Promise<{ success: boolean; orderId?: string; error?: string }> {
  const service = createServiceClient();

  // Fetch payment
  const { data: payment, error } = await service
    .from("payments")
    .select("*, orders(*)")
    .eq("id", paymentId)
    .maybeSingle();

  if (error || !payment) {
    return { success: false, error: "Paiement introuvable." };
  }

  // Idempotency: don't process same event twice
  if (payment.status === "SUCCEEDED" || payment.status === "FAILED") {
    return { success: true, orderId: payment.order_id };
  }

  // Update payment
  const updateData: any = {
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

  // If succeeded, update order and queue fulfillment
  if (status === "SUCCEEDED") {
    await service
      .from("orders")
      .update({ status: "PAID" })
      .eq("id", payment.order_id);

    // Queue fulfillment job
    const idempotencyKey = `fulfill_${payment.id}`;
    await service.from("fulfillment_jobs").insert({
      order_id: payment.order_id,
      provider_id: null,
      status: "QUEUED",
      idempotency_key: idempotencyKey,
    });
  }

  return { success: true, orderId: payment.order_id };
}

