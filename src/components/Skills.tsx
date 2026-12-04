import { SKILL_GROUPS } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="border-b border-zinc-200/80 bg-[#f8f9fb] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-[#131720]">
            Technical Interests & Skills
          </h2>
          <p className="mt-1.5 text-sm text-zinc-600">
            Distinguishing foundational focus areas from libraries and infrastructure applied across project repositories.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-lg border border-zinc-200 bg-white p-6"
            >
              <h3 className="text-base font-semibold text-[#131720]">
                {group.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-600">{group.subtitle}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-zinc-200 bg-[#f8f9fb] px-3 py-1.5 text-sm font-medium text-zinc-800"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
