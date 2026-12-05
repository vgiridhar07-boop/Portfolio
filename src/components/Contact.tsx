"use client";

import { type FormEvent, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { QrCode } from "@/components/QrCode";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; text: string }
  | { kind: "error"; text: string; fieldErrors?: Record<string, string> };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { contact } = PERSONAL_INFO;
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<SubmitStatus>({ kind: "idle" });

  async function handleCopyEmail() {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function validateClient(values: FormState): Record<string, string> {
    const errors: Record<string, string> = {};
    if (values.name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (values.subject.trim().length < 3) {
      errors.subject = "Please enter a subject (at least 3 characters).";
    }
    if (values.message.trim().length < 10) {
      errors.message = "Please enter a message (at least 10 characters).";
    }
    return errors;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const clientErrors = validateClient(form);
    if (Object.keys(clientErrors).length > 0) {
      setStatus({
        kind: "error",
        text: "Please review the highlighted fields before sending.",
        fieldErrors: clientErrors,
      });
      return;
    }

    setStatus({ kind: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        setStatus({
          kind: "error",
          text:
            data.error ||
            "Unable to deliver your message right now. Please try again later.",
          fieldErrors: data.fieldErrors,
        });
        return;
      }

      setStatus({
        kind: "success",
        text: data.message || "Your message has been sent.",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({
        kind: "error",
        text: "Network error while sending the form. Please check your connection.",
      });
    }
  }

  const fieldErrors = status.kind === "error" ? status.fieldErrors : undefined;

  return (
    <section
      id="contact"
      className="border-b border-[#d8d3c8] bg-[#faf8f4] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Pinterest "LET'S BUILD SOMETHING GREAT" + QR + Direct Links */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <h2 className="text-2xl font-bold uppercase tracking-tight text-[#14171f] sm:text-3xl">
                Let&apos;s Build
                <span className="block font-serif font-normal text-[#1d4ed8]">
                  Something Great
                </span>
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#474d59]">
                Open to conversations about AI &amp; Machine Learning, agentic AI
                systems, student engineering collaborations, and full-stack
                projects.
              </p>

              {/* Direct Contact Channels (configurable, never fabricated) */}
              <div className="mt-7 divide-y divide-[#d8d3c8] border border-[#d8d3c8] bg-[#f4f1ea]">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#1d4ed8]"
                      strokeWidth={1.75}
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6b7280]">
                        Email
                      </p>
                      {contact.email ? (
                        <a
                          href={`mailto:${contact.email}`}
                          className="block truncate text-sm font-medium text-[#14171f] hover:text-[#1d4ed8]"
                        >
                          {contact.email}
                        </a>
                      ) : (
                        <p className="text-xs text-[#6b7280]">
                          Configurable via{" "}
                          <code className="font-mono text-[11px] text-[#14171f]">
                            NEXT_PUBLIC_CONTACT_EMAIL
                          </code>
                        </p>
                      )}
                    </div>
                  </div>
                  {contact.email && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 items-center gap-1 border border-[#d8d3c8] bg-[#faf8f4] px-2.5 py-1 font-mono text-[11px] text-[#14171f] transition-colors hover:border-[#14171f]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[#1d4ed8]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* LinkedIn */}
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-[#ebe6dc]/60"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Linkedin
                      className="h-4 w-4 shrink-0 text-[#1d4ed8]"
                      strokeWidth={1.75}
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6b7280]">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-medium text-[#14171f]">
                        {PERSONAL_INFO.name}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#474d59]"
                    strokeWidth={1.75}
                  />
                </a>

                {/* GitHub */}
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-[#ebe6dc]/60"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Github
                      className="h-4 w-4 shrink-0 text-[#1d4ed8]"
                      strokeWidth={1.75}
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6b7280]">
                        GitHub
                      </p>
                      <p className="truncate text-sm font-medium text-[#14171f]">
                        github.com/{PERSONAL_INFO.githubHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#474d59]"
                    strokeWidth={1.75}
                  />
                </a>

                {/* Optional Phone (shown when configured) */}
                {contact.phone && (
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-[#ebe6dc]/60"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Phone
                        className="h-4 w-4 shrink-0 text-[#1d4ed8]"
                        strokeWidth={1.75}
                      />
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6b7280]">
                          Phone
                        </p>
                        <p className="truncate text-sm font-medium text-[#14171f]">
                          {contact.phone}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#474d59]"
                      strokeWidth={1.75}
                    />
                  </a>
                )}

                {/* Optional Location (shown when configured) */}
                {contact.location && (
                  <div className="flex items-center gap-3 p-4">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[#1d4ed8]"
                      strokeWidth={1.75}
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6b7280]">
                        Location
                      </p>
                      <p className="truncate text-sm font-medium text-[#14171f]">
                        {contact.location}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Reference-inspired QR Code Block */}
            <div className="flex items-center gap-5 border border-[#d8d3c8] bg-[#f4f1ea] p-4">
              <QrCode />
              <div className="space-y-1">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14171f]">
                  Scan To Visit GitHub
                </p>
                <p className="text-xs leading-relaxed text-[#474d59]">
                  Direct QR link to all five repositories on{" "}
                  <span className="font-mono text-[#1d4ed8]">
                    @{PERSONAL_INFO.githubHandle}
                  </span>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="border border-[#d8d3c8] bg-[#f4f1ea] p-6 sm:p-8 lg:col-span-7">
            <div className="border-b border-[#d8d3c8] pb-4">
              <h3 className="text-base font-bold uppercase tracking-[0.08em] text-[#14171f]">
                Send a Message
              </h3>
              <p className="mt-1 text-xs text-[#474d59]">
                Submits via the portfolio <code className="font-mono">/api/contact</code>{" "}
                endpoint (supports Resend or Formspree/Webhook configuration).
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#14171f]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Your name"
                    className="border border-[#d8d3c8] bg-[#faf8f4] px-3.5 py-2.5 text-sm text-[#14171f] placeholder:text-[#6b7280] focus:border-[#1d4ed8] focus:outline-none"
                  />
                  {fieldErrors?.name && (
                    <p className="text-xs text-red-700">{fieldErrors.name}</p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#14171f]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    className="border border-[#d8d3c8] bg-[#faf8f4] px-3.5 py-2.5 text-sm text-[#14171f] placeholder:text-[#6b7280] focus:border-[#1d4ed8] focus:outline-none"
                  />
                  {fieldErrors?.email && (
                    <p className="text-xs text-red-700">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-subject"
                  className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#14171f]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder="Project collaboration, AI/ML opportunity, or feedback"
                  className="border border-[#d8d3c8] bg-[#faf8f4] px-3.5 py-2.5 text-sm text-[#14171f] placeholder:text-[#6b7280] focus:border-[#1d4ed8] focus:outline-none"
                />
                {fieldErrors?.subject && (
                  <p className="text-xs text-red-700">{fieldErrors.subject}</p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#14171f]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Write your message here..."
                  className="resize-y border border-[#d8d3c8] bg-[#faf8f4] px-3.5 py-2.5 text-sm text-[#14171f] placeholder:text-[#6b7280] focus:border-[#1d4ed8] focus:outline-none"
                />
                {fieldErrors?.message && (
                  <p className="text-xs text-red-700">{fieldErrors.message}</p>
                )}
              </div>

              {status.kind === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 border border-[#1d4ed8]/40 bg-[#dbeafe]/60 p-3.5 text-xs text-[#1e3a8a]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.kind === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-3.5 text-xs text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.text}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status.kind === "submitting"}
                  className="inline-flex items-center gap-2 bg-[#14171f] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f1ea] transition-all hover:bg-[#1d4ed8] active:translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>
                    {status.kind === "submitting"
                      ? "Sending..."
                      : "Send Message"}
                  </span>
                </button>

                <span className="font-mono text-[11px] text-[#6b7280]">
                  Server-validated · No fake delivery
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
