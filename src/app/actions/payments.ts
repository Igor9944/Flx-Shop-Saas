"use server";

/**
 * FLEX SHOP — Payment server actions
 *
 * Real payment confirmation is restricted to verified webhooks calling
 * confirmPaymentInternal (not exposed as a client-callable Server Action).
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

function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

/**
 * Initiate a payment for an order. Creates a payment record in PENDING status
 * and returns the development-only test checkout URL.
 */
export async function initiatePaymentAction(
  input: InitiatePaymentInput
): Promise<ActionResult<PaymentInitiationResult>> {
  const validated = initiatePaymentSchema.safeParse(input);
  if (!validated.success) {
    return {
      success: false,
      error: validated.error.issues[0]?.message ?? "Erreur de validation.",
    };
  }

  const { orderId, provider, method, idempotencyKey } = validated.data;
  if (provider !== "test") {
    return {
      success: false,
      error: "Ce fournisseur de paiement n'est pas encore activé.",
    };
  }
  if (process.env.NODE_ENV === "production") {
    return {
      success: false,
      error: "Le paiement de test est désactivé en production.",
    };
  }
  if (!isSupabaseConfigured()) {
    return {
      success: false,
      error: "Supabase n'est pas configuré dans cet environnement.",
    };
  }

  const supabase = await createServerClient();
  const service = createServiceClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return { success: false, error: "Non authentifié." };
  }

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

  const { data: order, error: orderError } = await service
    .from("orders")
    .select("*, order_items(*, price_versions(*))")
    .eq("id", orderId)
    .eq("customer_id", user.id)
    .maybeSingle();

  if (orderError || !order) {
    return { success: false, error: "Commande introuvable." };
  }

  const currentStatus = (order as { status?: string }).status;
  if (currentStatus !== "DRAFT" && currentStatus !== "PENDING_PAYMENT") {
    return {
      success: false,
      error: `La commande est déjà dans l'état ${currentStatus}.`,
    };
  }

  const snapshot = (order as { snapshot?: { totalAmount?: number; currency?: string } }).snapshot;
  const totalAmount = snapshot?.totalAmount ?? 0;
  const currency = snapshot?.currency ?? "XOF";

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
    return {
      success: false,
      error: paymentError?.message ?? "Erreur de création du paiement.",
    };
  }

  await service
    .from("orders")
    .update({ status: "PENDING_PAYMENT" })
    .eq("id", orderId);

  await service.from("idempotency_keys").insert({
    key: idempotencyKey,
    scope: "payment",
    resource_id: payment.id,
    expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  });

  const providerReference = `test_${payment.id}`;
  const locale = (await cookies()).get("NEXT_LOCALE")?.value === "en" ? "en" : "fr";
  const checkoutUrl = `/api/payments/test-checkout?paymentId=${payment.id}&locale=${locale}`;

  return {
    success: true,
    data: {
      paymentId: payment.id,
      checkoutUrl,
      providerReference,
      testMode: true,
    },
  };
}
