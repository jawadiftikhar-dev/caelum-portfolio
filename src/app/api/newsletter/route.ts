import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/schemas";
import { isRateLimited } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = newsletterSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message:
          parsed.error.issues[0]?.message ?? "Please enter a valid email address.",
      },
      { status: 422 },
    );
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() ?? "local";
  if (isRateLimited(`newsletter:${ip}`, 5, 60_000)) {
    return NextResponse.json(
      { ok: false, message: "Please try again in a minute." },
      { status: 429 },
    );
  }

  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: parsed.data.email,
          subscribedAt: new Date().toISOString(),
          source: "eliascaelum.com",
        }),
      });
      if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
    } catch (error) {
      console.error("[newsletter] Failed to deliver to webhook:", error);
      return NextResponse.json(
        {
          ok: false,
          message: "The subscription could not be saved. Please try again.",
        },
        { status: 502 },
      );
    }
  } else {
    // Demo mode: validated and acknowledged so the UI feedback loop works.
    // Set NEWSLETTER_WEBHOOK_URL to connect a real list provider.
    console.info(
      "[newsletter] New subscriber received (demo mode). Connect NEWSLETTER_WEBHOOK_URL to store it.",
    );
  }

  return NextResponse.json({ ok: true, message: "You’re on the list." });
}
