import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PERSONAL_INFO, type Project } from "@/data/portfolio";
import { ProjectVisual } from "@/components/ProjectVisual";

interface ProjectsProps {
  projects: Project[];
  liveSynced: boolean;
}

export function Projects({ projects, liveSynced }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="border-b border-[#d8d3c8] bg-[#f4f1ea] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* 3-Zone Editorial Section Header (matching reference Selected Projects band) */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-[#d8d3c8] pb-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold uppercase tracking-tight text-[#14171f] sm:text-3xl">
              Selected
              <span className="block font-serif font-normal text-[#1d4ed8]">
                Projects
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#474d59] lg:col-span-5">
            Five repositories built with equal engineering attention across AI
            education, logistics marketplaces, automated identity design, civic
            triage, and live fleet telemetry.
          </p>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-3 lg:justify-end">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6b7280]">
              {liveSynced ? "GitHub Live Sync" : "Verified Snapshot"}
            </span>
            <a
              href={`${PERSONAL_INFO.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#14171f] transition-colors hover:text-[#1d4ed8]"
            >
              <span>View All Repos</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#1d4ed8]" strokeWidth={1.75} />
            </a>
          </div>
        </div>

        {/* Equal-Sized 5-Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:auto-rows-fr">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex h-full flex-col justify-between border border-[#d8d3c8] bg-[#faf8f4] transition-all duration-200 hover:border-[#14171f]"
            >
              <div>
                {/* Visual Representation Tile */}
                <ProjectVisual kind={project.visualKind} title={project.name} />

                {/* Numbered Index + Title Row (faithful to reference 01-04 cards) */}
                <div className="p-6 pb-0">
                  <div className="flex items-start gap-3.5 border-b border-[#d8d3c8] pb-4">
                    <span className="font-serif text-3xl leading-none text-[#1d4ed8]">
                      {project.index}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold tracking-tight text-[#14171f] sm:text-lg">
                        {project.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#474d59]">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#474d59]">
                    {project.description}
                  </p>

                  {/* Implemented Features */}
                  <ul className="mt-4 space-y-2 border-t border-[#d8d3c8]/80 pt-4 text-[13px] leading-snug text-[#474d59]">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#1d4ed8]"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technology Tags & GitHub Action */}
              <div className="mt-6 p-6 pt-0">
                <div className="border-t border-[#d8d3c8] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#d8d3c8] bg-[#f4f1ea] px-2 py-0.5 font-mono text-[11px] text-[#14171f]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#14171f] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#f4f1ea] transition-colors hover:bg-[#1d4ed8]"
                    >
                      <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>GitHub Repo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>

                    {project.primaryLanguage && (
                      <span className="font-mono text-[11px] text-[#6b7280]">
                        {project.primaryLanguage}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
