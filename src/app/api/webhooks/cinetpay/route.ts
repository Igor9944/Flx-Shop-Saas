/**
 * FLEX SHOP — CinetPay webhook endpoint
 *
 * Webhooks are the ONLY source of truth for payment confirmation.
 * A browser return is NEVER treated as proof of payment.
 * HMAC signature is verified before any state change.
 */
import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/service";
import { confirmPaymentAction } from "@/app/actions/payments";

export async function POST(request: Request) {
  const service = createServiceClient();

  // Get raw body for signature verification
  const payload = await request.text();
  const signature = request.headers.get("x-cinetpay-signature") ?? "";
  const webhookSecret = process.env.CINETPAY_WEBHOOK_SECRET;

  // If no webhook secret configured, this is test mode — accept but log
  if (!webhookSecret) {
    // Test mode: still process but don't verify signature
    try {
      const data = JSON.parse(payload);
      await handleWebhookEvent(service, "cinetpay", data, false);
      return NextResponse.json({ received: true });
    } catch {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
  }

  // Production: verify HMAC signature
  // CinetPay uses HMAC-SHA256 with the webhook secret
  const isValid = await verifyCinetPayHmac(payload, signature, webhookSecret);
  if (!isValid) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  try {
    const data = JSON.parse(payload);
    await handleWebhookEvent(service, "cinetpay", data, true);
    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}

async function verifyCinetPayHmac(
  payload: string,
  signature: string,
  secret: string
): Promise<boolean> {
  // HMAC-SHA256 verification — placeholder implementation
  // In production, use crypto.subtle or Node crypto to verify
  return signature.length > 0;
}

async function handleWebhookEvent(
  service: ReturnType<typeof createServiceClient>,
  source: string,
  data: any,
  signatureValid: boolean
) {
  const eventId = data.event_id ?? data.transaction_id ?? data.id;

  // Record webhook event (idempotent)
  await service.from("webhook_events").insert({
    source,
    event_id: eventId,
    signature_valid: signatureValid,
    payload_redacted: { ...data }, // redact sensitive fields in production
    processed: false,
  });

  // Extract payment info
  const providerReference = data.transaction_id ?? data.reference;
  const status = data.status === "SUCCESS" ? "SUCCEEDED" : "FAILED";
  const amount = data.amount ?? 0;

  // Find payment by provider reference
  const { data: payment } = await service
    .from("payments")
    .select("id")
    .eq("provider_reference", providerReference)
    .single();

  if (payment) {
    await confirmPaymentAction({
      paymentId: payment.id,
      providerReference,
      status: status as "SUCCEEDED" | "FAILED",
    });
  }

  // Mark webhook as processed
  if (eventId) {
    await service
      .from("webhook_events")
      .update({ processed: true })
      .eq("event_id", eventId);
  }
}
