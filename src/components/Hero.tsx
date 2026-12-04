import { ArrowDownRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="top"
      className="border-b border-zinc-200/80 bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-8">
          <h1 className="text-3xl font-bold tracking-tight text-[#131720] sm:text-5xl sm:leading-[1.08]">
            {PERSONAL_INFO.name}
          </h1>

          <p className="mt-4 text-lg font-medium text-[#2563eb] sm:text-xl">
            {PERSONAL_INFO.title}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-[17px]">
            {PERSONAL_INFO.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-[#2563eb] px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#1d4ed8] active:translate-y-[1px]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-[#131720] transition-all hover:border-zinc-400 hover:bg-zinc-50 active:translate-y-[1px]"
            >
              <Github className="h-4 w-4" strokeWidth={1.75} />
              <span>GitHub</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-[#131720] transition-all hover:border-zinc-400 hover:bg-zinc-50 active:translate-y-[1px]"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              <span>Contact Me</span>
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-sm font-medium text-zinc-600 transition-colors hover:text-[#2563eb]"
            >
              <Linkedin className="h-4 w-4" strokeWidth={1.75} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <aside
          aria-label="Academic and engineering summary"
          className="rounded-lg border border-zinc-200 bg-[#f8f9fb] p-6 lg:col-span-4"
        >
          <div className="flex items-center justify-between border-b border-zinc-200 pb-5">
            <div
              aria-hidden="true"
              className="flex h-14 w-14 items-center justify-center rounded-md bg-[#131720] font-mono text-xl font-semibold tracking-tight text-white"
            >
              {PERSONAL_INFO.initials}
            </div>
            <span className="font-mono text-xs text-zinc-500">
              Class of {PERSONAL_INFO.education.expectedGraduation}
            </span>
          </div>

          <dl className="mt-5 space-y-3.5 text-sm">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Focus
              </dt>
              <dd className="mt-0.5 font-medium text-[#131720]">
                {PERSONAL_INFO.subtitle}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Degree
              </dt>
              <dd className="mt-0.5 text-zinc-700">
                {PERSONAL_INFO.education.degree}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Institution
              </dt>
              <dd className="mt-0.5 text-zinc-700">
                {PERSONAL_INFO.education.institution}
              </dd>
            </div>

            <div className="flex items-start gap-1.5 pt-1 text-zinc-600">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" strokeWidth={1.75} />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
