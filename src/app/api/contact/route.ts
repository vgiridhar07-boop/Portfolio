import { NextResponse } from "next/server";
import { PERSONAL_INFO } from "@/data/portfolio";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = "Please enter your name (2–100 characters).";
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (subject.length < 3 || subject.length > 140) {
    fieldErrors.subject = "Please enter a subject (3–140 characters).";
  }
  if (message.length < 10 || message.length > 3000) {
    fieldErrors.message = "Please enter a message (10–3000 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const contactToEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || PERSONAL_INFO.contact.email;
  const resendFromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  // Option A: Legitimate delivery via Resend REST API
  if (resendApiKey && contactToEmail) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFromEmail,
          to: [contactToEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "The mail provider rejected the message. Please verify your Resend configuration.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "resend",
        message: "Message delivered successfully.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to reach the email delivery service right now.",
        },
        { status: 502 }
      );
    }
  }

  // Option B: Legitimate delivery via Formspree or JSON webhook endpoint
  if (webhookUrl) {
    try {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
        signal: AbortSignal.timeout(8000),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "The configured form endpoint returned an error. Please try again later.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "webhook",
        message: "Message delivered successfully.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to reach the configured form endpoint right now.",
        },
        { status: 502 }
      );
    }
  }

  // Honest 503 response when no mail provider is configured — never fake a success response.
  return NextResponse.json(
    {
      ok: false,
      configured: false,
      error:
        "Contact form delivery is not configured on this server yet. Set RESEND_API_KEY + CONTACT_TO_EMAIL (or CONTACT_WEBHOOK_URL) in environment variables.",
    },
    { status: 503 }
  );
}
