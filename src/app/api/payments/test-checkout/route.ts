/**
 * FLEX SHOP — Test checkout API route
 *
 * Simulates a payment provider checkout page in test mode.
 * CLEARLY MARKED as test mode — never pretends to be a real provider.
 */
import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/service";
import { confirmPaymentInternal } from "@/lib/payments/confirm";

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { searchParams } = new URL(request.url);
  const paymentId = searchParams.get("paymentId");
  const ref = searchParams.get("ref");

  if (!paymentId && !ref) {
    return NextResponse.json({ error: "Missing payment reference" }, { status: 400 });
  }

  const service = createServiceClient();
  let paymentQuery = service.from("payments").select("*, orders(*)");
  if (paymentId) {
    paymentQuery = paymentQuery.eq("id", paymentId);
  } else {
    const refMatch = /^test_(.+)_\d+$/.exec(ref ?? "");
    const orderId = refMatch?.[1];
    if (!orderId) {
      return NextResponse.json({ error: "Invalid test payment reference" }, { status: 400 });
    }
    paymentQuery = paymentQuery.eq("order_id", orderId);
  }
  const { data: payment, error: paymentError } = await paymentQuery.maybeSingle();

  if (paymentError) {
    return NextResponse.json({ error: "Unable to load payment" }, { status: 500 });
  }
  if (!payment || payment.provider !== "test") {
    return NextResponse.json({ error: "Payment not found" }, { status: 404 });
  }

  const locale = searchParams.get("locale") === "en" ? "en" : "fr";
  const orderReference = escapeHtml(String(payment.orders?.reference ?? ""));
  const currency = escapeHtml(String(payment.currency_code ?? ""));

  // Test mode page — clearly marked
  return new Response(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>FLEX SHOP — Test Payment</title>
      <style>
        body { font-family: system-ui, sans-serif; max-width: 500px; margin: 60px auto; padding: 20px; background: #f8fafc; }
        .card { background: white; padding: 40px; border-radius: 12px; border: 2px solid #f59e0b; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        .test-badge { display: inline-block; background: #f59e0b; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; margin-bottom: 20px; }
        h1 { color: #1e293b; margin-bottom: 20px; }
        .amount { font-size: 24px; font-weight: bold; color: #1e293b; margin-bottom: 30px; }
        button { background: #f59e0b; color: white; border: none; padding: 12px 24px; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; width: 100%; }
        button:hover { background: #d97706; }
        .warning { color: #92400e; background: #fef3c7; padding: 12px; border-radius: 8px; font-size: 14px; margin-bottom: 20px; }
      </style>
    </head>
    <body>
      <div class="card">
        <span class="test-badge">MODE TEST — PAS DE PAIEMENT RÉEL</span>
        <h1>FLEX SHOP — Paiement de test</h1>
        <div class="warning">Ce simulateur est uniquement pour le développement. Aucun paiement réel n'est effectué.</div>
        <div class="amount">${Number(payment.amount).toLocaleString("fr-FR")} ${currency}</div>
        <p>Commande: <strong>${orderReference}</strong></p>
        <button onclick="confirmPayment()">Confirmer le paiement (test)</button>
      </div>
      <script>
        async function confirmPayment() {
          const res = await fetch(window.location.href, { method: 'POST' });
          if (res.ok) {
            document.body.innerHTML = '<div style="text-align:center; padding:40px;"><h2 style="color:#16a34a;">✓ Paiement confirmé (test)</h2><p>Vous serez redirigé...</p></div>';
            setTimeout(() => { window.location.href = '/${locale}/orders'; }, 2000);
          } else {
            alert('Erreur de confirmation');
          }
        }
      </script>
    </body>
    </html>
  `);
}

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { searchParams } = new URL(request.url);
  const paymentId = searchParams.get("paymentId");

  if (!paymentId) {
    return NextResponse.json({ error: "Missing payment ID" }, { status: 400 });
  }

  const service = createServiceClient();
  const { data: payment, error: paymentError } = await service
    .from("payments")
    .select("provider")
    .eq("id", paymentId)
    .maybeSingle();

  if (paymentError) {
    return NextResponse.json({ error: "Unable to validate test payment" }, { status: 500 });
  }
  if (!payment || payment.provider !== "test") {
    return NextResponse.json({ error: "Payment not found" }, { status: 404 });
  }

  // Confirm payment server-side (test mode)
  const result = await confirmPaymentInternal({
    paymentId,
    providerReference: `test_confirmed_${paymentId}`,
    status: "SUCCEEDED",
  });

  if (!result.success) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json({ success: true, orderId: result.orderId });
}
