import { PERSONAL_INFO } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="border-b border-zinc-200/80 bg-[#f8f9fb] py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-4">
          <h2 className="text-2xl font-semibold tracking-tight text-[#131720]">
            About Me
          </h2>
        </div>

        <div className="space-y-4 lg:col-span-8">
          {PERSONAL_INFO.aboutParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className="max-w-2xl text-base leading-relaxed text-zinc-700"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
