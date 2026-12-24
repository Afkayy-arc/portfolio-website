import { NextRequest, NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/email";
import { rateLimiter } from "@/lib/rate-limiter";
import { clientIp } from "@/lib/request";
import { contactFormSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  const parsed = contactFormSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Check your name, email and message, then try again." }, { status: 400 });

  const limit = rateLimiter.check(clientIp(request));
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "That’s a few messages in a row. Email me directly instead." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  try {
    await sendContactEmail(parsed.data);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact email failed:", error);
    return NextResponse.json({ error: "The message didn’t send. Email me directly instead." }, { status: 502 });
  }
}
