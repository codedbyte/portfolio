import { projects } from "@/content/site";
import { ArrowUpRight } from "./icons";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="reveal border-b border-line/60 px-5 py-14 md:px-8 md:py-20 lg:px-12 lg:py-24"
    >
      <div>
        <div>
          <p className="label flex items-center gap-3 text-accent"><span aria-hidden="true" className="h-px w-10 shrink-0 bg-accent" />Projects</p>
          <h2
            id="projects-title"
            className="mt-3 text-[clamp(2rem,4.4vw,4rem)] font-bold leading-[0.95] tracking-[-0.04em] text-bone"
          >
            Things I&apos;ve built
          </h2>
        </div>
      </div>

      <div className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2">
        {projects.map((project, index) => (
          <article
            key={project.title}
            className="group flex flex-col justify-between"
          >
            <div>
              <span aria-hidden="true" className="mb-5 block h-px w-8 bg-bone/25 transition-colors duration-300 group-hover:bg-accent" />
              <div className="flex items-start justify-between gap-4">
                <p className="label text-accent">{project.category}</p>
                <span className="label text-[9px] text-bone/35">
                  0{index + 1} · {project.period}
                </span>
              </div>

              <h3 className="mt-4 text-[clamp(1.25rem,2vw,1.65rem)] font-bold leading-[1.15] tracking-[-0.02em] text-bone transition-colors duration-300 group-hover:text-accent">
                {project.title}
              </h3>
              <p className="mt-3 max-w-[54ch] text-[14.5px] leading-[1.65] text-bone/70 sm:text-[15px]">
                {project.summary}
              </p>

              <p className="mt-5 text-[clamp(1.05rem,1.7vw,1.35rem)] font-semibold leading-tight tracking-[-0.02em] text-accent">
                {project.metric}
              </p>
            </div>

            <div className="mt-7 flex items-end justify-between gap-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-bone/45">
                {project.stack}
              </p>
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-bone/70 transition-colors hover:text-accent"
                >
                  Visit
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
