import Image from "next/image";
import { ArrowDownRight, Github, Linkedin, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="home"
      className="relative border-b border-[#d8d3c8] bg-[#f4f1ea]"
    >
      <div className="mx-auto flex max-w-[1380px]">
        {/* Left vertical margin rail (desktop editorial framing from reference) */}
        <aside
          aria-hidden="true"
          className="hidden w-10 shrink-0 flex-col items-center justify-between border-r border-[#d8d3c8] py-8 xl:flex"
        >
          <span className="vertical-rail-left font-mono text-[10px] uppercase tracking-[0.22em] text-[#6b7280]">
            AI &amp; ML Engineering
          </span>
          <span className="h-12 w-px bg-[#d8d3c8]" />
          <span className="vertical-rail-left font-mono text-[10px] uppercase tracking-[0.22em] text-[#6b7280]">
            Full-Stack Systems
          </span>
        </aside>

        {/* Main Hero Canvas */}
        <div className="min-w-0 flex-1 px-4 pb-14 pt-6 sm:px-6 sm:pb-16 sm:pt-8 lg:px-10 lg:pb-20">
          {/* Monumental Condensed Display Masthead */}
          <div className="relative select-none overflow-hidden pt-1">
            <h1
              aria-label={`${PERSONAL_INFO.name} — Portfolio`}
              className="editorial-masthead text-center font-normal uppercase text-[#14171f]"
            >
              PORTFOLIO
            </h1>
          </div>

          {/* Asymmetric Overlapping Hero Content */}
          <div className="relative z-10 mt-6 grid grid-cols-1 items-start gap-10 lg:mt-8 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Name, Headline, Intro, CTAs */}
            <div className="animate-fade-rise lg:col-span-6 lg:pb-4 lg:pt-2">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#474d59]">
                Hello, I&apos;m
              </p>

              <div className="mt-2">
                <p className="font-serif text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-[#14171f] sm:text-5xl xl:text-[3.5rem]">
                  {PERSONAL_INFO.firstName}
                  <br />
                  {PERSONAL_INFO.lastName}
                </p>
                <p className="mt-2 font-mono text-xs tracking-wide text-[#474d59]">
                  {PERSONAL_INFO.name}
                </p>
              </div>

              <p className="mt-4 inline-block border-l-2 border-[#1d4ed8] pl-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#1d4ed8] sm:text-[13px]">
                {PERSONAL_INFO.headline}
              </p>

              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#474d59]">
                Studying at {PERSONAL_INFO.education.collegeShort} · Expected Graduation {PERSONAL_INFO.education.expectedGraduation}
              </p>

              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#474d59] sm:text-base">
                {PERSONAL_INFO.heroIntro}
              </p>

              {/* Primary & Secondary Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 bg-[#14171f] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f1ea] transition-all hover:bg-[#1d4ed8] active:translate-y-[1px]"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border border-[#14171f] bg-[#faf8f4] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#14171f] transition-all hover:bg-[#14171f] hover:text-[#f4f1ea] active:translate-y-[1px]"
                >
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Contact Me</span>
                </a>
              </div>

              {/* Social Links + Editorial Signature */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#d8d3c8] pt-5">
                <div className="flex items-center gap-5">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#14171f] transition-colors hover:text-[#1d4ed8]"
                  >
                    <Github className="h-4 w-4" strokeWidth={1.75} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#14171f] transition-colors hover:text-[#1d4ed8]"
                  >
                    <Linkedin className="h-4 w-4" strokeWidth={1.75} />
                    <span>LinkedIn</span>
                  </a>
                </div>

                <span
                  aria-hidden="true"
                  className="font-serif text-lg italic text-[#474d59]"
                >
                  {PERSONAL_INFO.shortName}
                </span>
              </div>
            </div>

            {/* Right Column: Editorial Portrait Stage with Electric-Blue Circle & Circular Stamp */}
            <div className="relative flex items-center justify-center lg:col-span-6 lg:-mt-12 lg:justify-end xl:-mt-16">
              <div className="relative flex w-full max-w-[430px] items-end justify-center pt-4 sm:pt-6 lg:pt-0">
                {/* Bold Geometric Circle Backdrop (Electric Blue accent matching reference composition) */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-4 left-2 h-64 w-64 rounded-full bg-[#1d4ed8] sm:left-4 sm:h-80 sm:w-80"
                />

                {/* Subtle secondary architectural ring */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-2 left-0 h-72 w-72 rounded-full border border-[#14171f]/15 sm:left-2 sm:h-[21rem] sm:w-[21rem]"
                />

                {/* Arch-framed Profile Photograph overlapping masthead & blue circle */}
                <div className="relative z-10 ml-6 w-[250px] overflow-hidden rounded-t-full border-4 border-[#f4f1ea] bg-[#e7e2d8] shadow-sm sm:ml-10 sm:w-[296px]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={PERSONAL_INFO.profileImage}
                      alt={`Portrait of ${PERSONAL_INFO.name}`}
                      fill
                      priority
                      sizes="(max-width: 640px) 250px, 296px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Circular Stamp Badge overlapping circle edge (adapted from reference) */}
                <div
                  aria-label="Aspiring Agentic AI Engineer, Class of 2029"
                  className="absolute bottom-8 right-0 z-20 flex h-24 w-24 items-center justify-center rounded-full border border-[#d8d3c8] bg-[#faf8f4] shadow-sm sm:right-1 sm:h-28 sm:w-28"
                >
                  <svg
                    viewBox="0 0 120 120"
                    className="animate-slow-spin h-full w-full p-1"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="badgeCirclePath"
                        d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                      />
                    </defs>
                    <text className="fill-[#14171f] font-mono text-[8.4px] font-medium uppercase tracking-[0.2em]">
                      <textPath href="#badgeCirclePath" startOffset="0%">
                        AGENTIC AI • B.TECH AI &amp; ML • VVITU •
                      </textPath>
                    </text>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#1d4ed8]">
                      VVITU
                    </span>
                    <span className="font-serif text-xs font-semibold text-[#14171f]">
                      2029
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right vertical margin rail */}
        <aside
          aria-hidden="true"
          className="hidden w-10 shrink-0 flex-col items-center justify-between border-l border-[#d8d3c8] py-8 xl:flex"
        >
          <span className="vertical-rail-right font-mono text-[10px] uppercase tracking-[0.22em] text-[#6b7280]">
            Agentic AI Focus
          </span>
          <span className="h-12 w-px bg-[#d8d3c8]" />
          <span className="vertical-rail-right font-mono text-[10px] uppercase tracking-[0.22em] text-[#6b7280]">
            Class of 2029
          </span>
        </aside>
      </div>
    </section>
  );
}
