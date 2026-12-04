import { ArrowUpRight, Github } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export function Projects() {
  return (
    <section id="projects" className="border-b border-zinc-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#131720]">
              Projects
            </h2>
            <p className="mt-1.5 text-sm text-zinc-600">
              Five full-stack and AI engineering projects inspected directly from repository source code.
            </p>
          </div>
          <span className="font-mono text-xs text-zinc-500">
            5 repositories
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:auto-rows-fr">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="flex h-full flex-col justify-between rounded-lg border border-zinc-200 bg-[#f8f9fb] p-6 transition-colors hover:border-zinc-300"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[#2563eb]">
                      {project.category}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#131720]">
                      {project.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-700">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-zinc-200/80 pt-4 text-sm text-zinc-600">
                  {project.verifiedHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-zinc-200/80 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-zinc-200 bg-white px-2 py-0.5 font-mono text-xs text-zinc-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#131720] transition-colors hover:text-[#2563eb]"
                  >
                    <Github className="h-4 w-4" strokeWidth={1.75} />
                    <span>View Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#2563eb] transition-colors hover:text-[#1d4ed8]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
