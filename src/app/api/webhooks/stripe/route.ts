import { NextResponse } from "next/server";

/**
 * Stripe webhook — verify signature and update booking/payment status (Step 7).
 */
export async function POST() {
  return NextResponse.json(
    { ok: true, message: "Webhook stub — implement in Step 7" },
    { status: 501 }
  );
}
