import { Bot, Compass, Layers, Radio } from "lucide-react";
import {
  ENGINEERING_PILLARS,
  SKILL_GROUPS,
  SKILL_METRICS,
} from "@/data/portfolio";

function PillarIcon({ icon }: { icon: "bot" | "layers" | "radio" | "compass" }) {
  switch (icon) {
    case "bot":
      return <Bot className="h-4 w-4" strokeWidth={1.75} />;
    case "layers":
      return <Layers className="h-4 w-4" strokeWidth={1.75} />;
    case "radio":
      return <Radio className="h-4 w-4" strokeWidth={1.75} />;
    case "compass":
      return <Compass className="h-4 w-4" strokeWidth={1.75} />;
  }
}

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-[#d8d3c8] bg-[#faf8f4] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* 3-Column Editorial Band matching Pinterest Skills & Expertise layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Stacked Heading + Verified Capability Rules */}
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold uppercase tracking-tight text-[#14171f] sm:text-3xl">
              Skills &amp;
              <span className="block font-serif font-normal text-[#1d4ed8]">
                Expertise
              </span>
            </h2>

            <div className="mt-8 space-y-4">
              {SKILL_METRICS.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#14171f]">
                      {item.label}
                    </span>
                    <span className="font-mono text-[10px] text-[#474d59]">
                      {item.evidence}
                    </span>
                  </div>
                  <div className="h-[2px] w-full bg-[#d8d3c8]">
                    <div
                      className={`h-full ${
                        item.category === "Verified"
                          ? "w-full bg-[#1d4ed8]"
                          : "w-2/3 bg-[#14171f]"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center Column: Editorial Pull-Quote + Honest Skill Inventory */}
          <div className="border-t border-[#d8d3c8] pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <span
              aria-hidden="true"
              className="block font-serif text-5xl leading-none text-[#1d4ed8]/35"
            >
              &ldquo;&rdquo;
            </span>

            <p className="mt-2 font-serif text-xl leading-relaxed text-[#14171f]">
              I build systems that pair reliable full-stack engineering with
              practical AI and structured LLM workflows.
            </p>

            <div className="mt-7 space-y-5 border-t border-[#d8d3c8] pt-5">
              {SKILL_GROUPS.map((group) => (
                <div key={group.title}>
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#1d4ed8]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#474d59]">
                    {group.subtitle}
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="border border-[#d8d3c8] bg-[#f4f1ea] px-2.5 py-1 font-mono text-[11px] text-[#14171f]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 4 Circular Icon Pillars (matching reference right column) */}
          <div className="border-t border-[#d8d3c8] pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="space-y-6">
              {ENGINEERING_PILLARS.map((pillar) => (
                <div key={pillar.title} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1d4ed8] text-[#faf8f4]">
                    <PillarIcon icon={pillar.icon} />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#14171f]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#474d59]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
