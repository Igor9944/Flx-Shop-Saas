/**
 * FLEX SHOP — CinetPay webhook with HMAC verification
 * Handles payment notifications from CinetPay.
 * Never trust browser returns — only server-verified webhooks confirm payments.
 */
import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/service";
import { createPaymentAdapter } from "@/lib/payments/factory";
import { queueFulfillmentAction } from "@/app/actions/fulfillment";
import { sendNotificationAction } from "@/app/actions/notifications";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const signature = request.headers.get("x-cinetpay-signature") ?? "";
    const timestamp = request.headers.get("x-cinetpay-timestamp") ?? "";

    // Verify HMAC signature if secret is configured
    if (process.env.CINETPAY_WEBHOOK_SECRET) {
      const crypto = await import("crypto");
      const expectedSignature = crypto
        .createHmac("sha256", process.env.CINETPAY_WEBHOOK_SECRET)
        .update(`${timestamp}.${JSON.stringify(body)}`)
        .digest("hex");

      if (signature !== expectedSignature) {
        console.error("[CinetPay] Invalid signature", { received: signature, expected: expectedSignature });
        return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
      }
    }

    // Extract payment data
    const {
      order_id: orderId,
      payment_status,
      amount,
      currency,
      transaction_id: providerReference,
      customer_phone,
      customer_email,
    } = body;

    if (!orderId || !payment_status) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const service = createServiceClient();

    // Check for idempotency
    const { data: existingPayment } = await service
      .from("payments")
      .select("id, status, order_id")
      .eq("provider_reference", providerReference)
      .maybeSingle();

    if (existingPayment) {
      // Already processed — return success to prevent retries
      return NextResponse.json({ success: true, message: "Already processed" });
    }

    // Map CinetPay status to internal status
    const statusMap: Record<string, string> = {
      ACCEPTED: "SUCCEEDED",
      REFUSED: "FAILED",
      EXPIRED: "EXPIRED",
    };

    const internalStatus = statusMap[payment_status] ?? "PENDING";

    // Find the payment record by order_id
    const { data: payment, error: paymentError } = await service
      .from("payments")
      .select("id, order_id, status, amount, currency_code")
      .eq("order_id", orderId)
      .eq("provider", "cinetpay")
      .maybeSingle();

    if (paymentError || !payment) {
      console.error("[CinetPay] Payment not found", { orderId, error: paymentError });
      return NextResponse.json({ error: "Payment not found" }, { status: 404 });
    }

    // Verify amount matches
    if (payment.amount !== amount) {
      console.error("[CinetPay] Amount mismatch", { expected: payment.amount, received: amount });
      return NextResponse.json({ error: "Amount mismatch" }, { status: 400 });
    }

    // Update payment status
    const { error: updateError } = await service
      .from("payments")
      .update({
        status: internalStatus,
        provider_reference: providerReference,
        provider_response: body,
        paid_at: internalStatus === "SUCCEEDED" ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", payment.id);

    if (updateError) {
      console.error("[CinetPay] Failed to update payment", updateError);
      return NextResponse.json({ error: "Update failed" }, { status: 500 });
    }

    // If payment succeeded, queue fulfillment and notify customer
    if (internalStatus === "SUCCEEDED") {
      // Update order status
      await service
        .from("orders")
        .update({ status: "PAID", updated_at: new Date().toISOString() })
        .eq("id", orderId);

      // Queue fulfillment job
      await queueFulfillmentAction(orderId);

      // Notify customer
      const { data: order } = await service
        .from("orders")
        .select("customer_id, reference")
        .eq("id", orderId)
        .single();

      if (order) {
        await sendNotificationAction({
          userId: order.customer_id,
          type: "payment",
          title: "Paiement confirmé",
          message: `Votre paiement pour la commande ${order.reference} a été confirmé.`,
          link: `/orders/${orderId}`,
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[CinetPay] Webhook error", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
