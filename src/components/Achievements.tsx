import { Terminal } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="border-b border-zinc-200/80 bg-[#f8f9fb] py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-4">
          <h2 className="text-2xl font-semibold tracking-tight text-[#131720]">
            Hackathons & Achievements
          </h2>
        </div>

        <div className="space-y-4 lg:col-span-8">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-zinc-200 bg-white p-6"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-zinc-100 text-[#2563eb]">
                  <Terminal className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#131720]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                    {item.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
