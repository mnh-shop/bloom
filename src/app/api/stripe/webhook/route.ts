import { NextResponse } from "next/server";

export async function POST() {
  try {
    // In production: verify webhook signature with Stripe SDK
    // const event = stripe.webhooks.constructEvent(body, sig, webhookSecret);

    console.log("Stripe webhook received");

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Webhook error" }, { status: 400 });
  }
}
