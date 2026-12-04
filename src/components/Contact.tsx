"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="bg-[#131720] py-16 text-white sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Get in Touch
          </h2>
          <p className="mt-3 max-w-md text-base leading-relaxed text-zinc-300">
            Open to conversations around AI, Machine Learning, Agentic AI workflows, and full-stack software engineering projects.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-[#2563eb] px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#1d4ed8] active:translate-y-[1px]"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              <span>Send Email</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-md border border-zinc-700 bg-zinc-900/60 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white active:translate-y-[1px]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" strokeWidth={1.75} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={1.75} />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="divide-y divide-zinc-800 rounded-lg border border-zinc-800 bg-[#181d28]">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center justify-between gap-4 p-5 transition-colors hover:bg-zinc-800/50"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <Mail className="h-5 w-5 shrink-0 text-[#3b82f6]" strokeWidth={1.75} />
                <div className="min-w-0">
                  <p className="font-mono text-xs text-zinc-400">Email</p>
                  <p className="truncate text-sm font-medium text-white">
                    {PERSONAL_INFO.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400" strokeWidth={1.75} />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 p-5 transition-colors hover:bg-zinc-800/50"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <Linkedin className="h-5 w-5 shrink-0 text-[#3b82f6]" strokeWidth={1.75} />
                <div className="min-w-0">
                  <p className="font-mono text-xs text-zinc-400">LinkedIn</p>
                  <p className="truncate text-sm font-medium text-white">
                    {PERSONAL_INFO.name}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400" strokeWidth={1.75} />
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 p-5 transition-colors hover:bg-zinc-800/50"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <Github className="h-5 w-5 shrink-0 text-[#3b82f6]" strokeWidth={1.75} />
                <div className="min-w-0">
                  <p className="font-mono text-xs text-zinc-400">GitHub</p>
                  <p className="truncate text-sm font-medium text-white">
                    github.com/{PERSONAL_INFO.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
