import { PERSONAL_INFO } from "@/data/portfolio";

export function About() {
  return (
    <section
      id="about"
      className="border-b border-[#d8d3c8] bg-[#faf8f4] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Heading + Grounded Quick Facts */}
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold uppercase tracking-tight text-[#14171f] sm:text-3xl">
              About
              <span className="block font-serif font-normal text-[#1d4ed8]">
                Me
              </span>
            </h2>

            <dl className="mt-6 space-y-3 border-t border-[#d8d3c8] pt-5 text-xs">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-mono uppercase tracking-[0.14em] text-[#6b7280]">
                  College
                </dt>
                <dd className="text-right font-medium text-[#14171f]">
                  {PERSONAL_INFO.education.collegeShort}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-mono uppercase tracking-[0.14em] text-[#6b7280]">
                  Status
                </dt>
                <dd className="text-right font-medium text-[#14171f]">
                  {PERSONAL_INFO.education.status}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-mono uppercase tracking-[0.14em] text-[#6b7280]">
                  Discipline
                </dt>
                <dd className="text-right font-medium text-[#14171f]">
                  AI &amp; Machine Learning
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-mono uppercase tracking-[0.14em] text-[#6b7280]">
                  Direction
                </dt>
                <dd className="text-right font-medium text-[#1d4ed8]">
                  Agentic AI Systems
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Authentic Narrative */}
          <div className="space-y-4 lg:col-span-8">
            <p className="font-serif text-xl leading-snug text-[#14171f] sm:text-2xl">
              &ldquo;{PERSONAL_INFO.aboutQuote}&rdquo;
            </p>

            <div className="space-y-4 pt-2">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-3xl text-[15px] leading-relaxed text-[#474d59] sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
