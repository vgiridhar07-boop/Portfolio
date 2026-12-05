import { ArrowRight, GraduationCap } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Education() {
  const { education } = PERSONAL_INFO;

  return (
    <section
      id="education"
      className="border-b border-[#d8d3c8] bg-[#f4f1ea] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* 3-Zone Editorial Section Header matching reference band */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-[#d8d3c8] pb-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold uppercase tracking-tight text-[#14171f] sm:text-3xl">
              Academic
              <span className="block font-serif font-normal text-[#1d4ed8]">
                Education
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#474d59] lg:col-span-5">
            Undergraduate engineering foundation in artificial intelligence,
            machine learning, algorithms, and software systems.
          </p>

          <div className="flex items-center gap-2 lg:col-span-3 lg:justify-end">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#14171f]">
              Expected Graduation {education.expectedGraduation}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#1d4ed8]" strokeWidth={1.75} />
          </div>
        </div>

        {/* Bordered Editorial Panels */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <article className="flex flex-col justify-between border border-[#d8d3c8] bg-[#faf8f4] p-7 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d8d3c8] pb-4">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#1d4ed8]">
                  <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
                  <span>Undergraduate Degree</span>
                </div>
                <span className="border border-[#d8d3c8] bg-[#f4f1ea] px-2.5 py-0.5 font-mono text-[11px] text-[#14171f]">
                  {education.status}
                </span>
              </div>

              <h3 className="mt-5 font-serif text-2xl font-semibold leading-snug text-[#14171f]">
                {education.degree}
              </h3>

              <p className="mt-2 text-base font-medium text-[#474d59]">
                {education.institution}
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[#d8d3c8] pt-5 text-xs">
              <div>
                <dt className="font-mono uppercase tracking-[0.14em] text-[#6b7280]">
                  Current Standing
                </dt>
                <dd className="mt-1 font-medium text-[#14171f]">
                  {education.status}
                </dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-[0.14em] text-[#6b7280]">
                  Expected Graduation
                </dt>
                <dd className="mt-1 font-medium text-[#1d4ed8]">
                  {education.expectedGraduation}
                </dd>
              </div>
            </dl>
          </article>

          <article className="flex flex-col justify-between border border-[#d8d3c8] bg-[#faf8f4] p-7 lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1d4ed8]">
                Curriculum &amp; Independent Study
              </p>
              <h3 className="mt-3 text-base font-bold uppercase tracking-[0.06em] text-[#14171f]">
                Core Focus Areas
              </h3>
              <ul className="mt-5 space-y-3 border-t border-[#d8d3c8] pt-4 text-sm text-[#474d59]">
                {education.courseworkFocus.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#1d4ed8]"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 border-t border-[#d8d3c8] pt-4 font-mono text-[11px] text-[#6b7280]">
              VVITU · B.Tech AI &amp; ML
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
