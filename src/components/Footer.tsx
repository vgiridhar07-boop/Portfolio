import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#14171f] py-10 text-[#d8d3c8]">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-xl font-semibold text-[#faf8f4]">
              {PERSONAL_INFO.name}
            </p>
            <p className="mt-1 font-mono text-xs text-zinc-400">
              {PERSONAL_INFO.headline} · {PERSONAL_INFO.education.collegeShort}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:text-[#60a5fa]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400">
            <span>
              &copy; {currentYear} {PERSONAL_INFO.name}
            </span>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-[#60a5fa]"
            >
              <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>GitHub</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-[#60a5fa]"
            >
              <Linkedin className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>LinkedIn</span>
            </a>
            {PERSONAL_INFO.contact.email && (
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-[#60a5fa]"
              >
                <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{PERSONAL_INFO.contact.email}</span>
              </a>
            )}
          </div>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </footer>
  );
}
