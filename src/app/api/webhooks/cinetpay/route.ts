import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "CinetPay webhooks are disabled until signature verification is implemented." },
    { status: 503 }
  );
}
