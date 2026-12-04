import { GraduationCap, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Education() {
  const { education } = PERSONAL_INFO;

  return (
    <section id="education" className="border-b border-zinc-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-4">
          <h2 className="text-2xl font-semibold tracking-tight text-[#131720]">
            Education
          </h2>
        </div>

        <div className="lg:col-span-8">
          <div className="border-l-2 border-[#2563eb] pl-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#2563eb]">
                <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
                <span>Undergraduate Degree</span>
              </div>
              <span className="font-mono text-xs text-zinc-500">
                Expected graduation: {education.expectedGraduation}
              </span>
            </div>

            <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#131720]">
              {education.degree}
            </h3>

            <p className="mt-1 text-base text-zinc-700">
              {education.institution}
            </p>

            <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-zinc-500">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>{education.location}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
