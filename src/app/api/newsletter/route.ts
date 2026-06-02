import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }

    const apiKey = process.env.LOOP_API_KEY;
    if (apiKey) {
      // If Loop API key is configured, push to Loops.so
      const res = await fetch("https://app.loops.so/api/v1/contacts/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          source: "bloom-website",
        }),
      });

      if (!res.ok) {
        console.warn("Loops.so API error:", await res.text());
      }
    } else {
      // Fallback: log to stdout (store in DB for later import)
      console.log(`[NEWSLETTER] New subscriber: ${email.trim().toLowerCase()}`);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Newsletter error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
