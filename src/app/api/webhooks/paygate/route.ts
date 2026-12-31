/**
 * FLEX SHOP — PayGate webhook endpoint
 * Webhooks are the ONLY source of truth for payment confirmation.
 */
import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/service";

export async function POST(request: Request) {
  const service = createServiceClient();
  const payload = await request.text();
  const signature = request.headers.get("x-paygate-signature") ?? "";
  const webhookSecret = process.env.PAYGATE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    // Test mode
    try {
      const data = JSON.parse(payload);
      return NextResponse.json({ received: true, testMode: true });
    } catch {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
  }

  // Verify HMAC — placeholder
  if (!signature) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  try {
    const data = JSON.parse(payload);
    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
