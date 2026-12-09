import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas";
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

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message:
          parsed.error.issues[0]?.message ?? "Please check the form and try again.",
      },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // Honeypot: accept silently for bots, but never process the enquiry.
  if (data.website) {
    return NextResponse.json({ ok: true, message: "Message received." });
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() ?? "local";
  if (isRateLimited(`contact:${ip}`, 4, 60_000)) {
    return NextResponse.json(
      {
        ok: false,
        message: "That’s a few messages in quick succession. Please try again shortly.",
      },
      { status: 429 },
    );
  }

  const record = {
    name: data.name,
    email: data.email,
    company: data.company || null,
    projectType: data.projectType,
    budget: data.budget,
    timeline: data.timeline || null,
    message: data.message,
    submittedAt: new Date().toISOString(),
  };

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!response.ok) {
        throw new Error(`Webhook responded ${response.status}`);
      }
    } catch (error) {
      console.error("[contact] Failed to deliver to webhook:", error);
      return NextResponse.json(
        {
          ok: false,
          message:
            "The message could not be delivered. Please email hello@eliascaelum.com directly.",
        },
        { status: 502 },
      );
    }
  } else {
    // No delivery service configured in this demo build. The enquiry is
    // validated and logged so the form's full feedback loop can be tested.
    // Set CONTACT_WEBHOOK_URL to connect a real inbox or form provider.
    console.info(
      "[contact] New enquiry received (demo mode). Connect CONTACT_WEBHOOK_URL to deliver it.",
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Message received. Thank you — I’ll reply within two working days.",
  });
}
