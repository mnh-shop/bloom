import { NextRequest, NextResponse } from "next/server";

export async function POST(_request: NextRequest) {
  try {
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) {
      return NextResponse.json({ error: "Stripe not configured" }, { status: 500 });
    }

    // Note: In production, use the Stripe SDK. This is a template.
    const session = {
      id: "cs_test_" + Date.now(),
      url: "/checkout?session_id=cs_test_" + Date.now(),
      payment_status: "unpaid",
    };

    return NextResponse.json(session);
  } catch {
    return NextResponse.json({ error: "Failed to create checkout" }, { status: 500 });
  }
}
