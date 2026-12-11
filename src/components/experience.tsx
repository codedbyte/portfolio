import { experience } from "@/content/site";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="reveal border-b border-line/60 px-5 py-14 md:px-8 md:py-20 lg:px-12 lg:py-24"
    >
      <div>
        <div>
          <p className="label flex items-center gap-3 text-accent"><span aria-hidden="true" className="h-px w-10 shrink-0 bg-accent" />Experience</p>
          <h2
            id="experience-title"
            className="mt-3 text-[clamp(2rem,4.4vw,4rem)] font-bold leading-[0.95] tracking-[-0.04em] text-bone"
          >
            Where I&apos;ve shipped
          </h2>
        </div>
      </div>

      <div className="mt-2">
        {experience.map((job, index) => (
          <article
            key={`${job.company}-${job.period}`}
            className="grid gap-4 py-9 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12 lg:py-11"
          >
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 md:flex-col md:items-start md:gap-1.5">
              <p className="text-[13px] font-semibold tracking-[0.04em] text-accent">
                {job.period}
              </p>
              <p className="text-[13px] text-bone/50">{job.location}</p>
              <span className="label text-[9px] text-bone/30 md:mt-2">
                0{index + 1}
              </span>
            </div>

            <div>
              <span aria-hidden="true" className="mb-4 block h-px w-10 bg-bone/25" />
              <h3 className="text-[clamp(1.25rem,2vw,1.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-bone">
                {job.role}
              </h3>
              <p className="mt-1 text-[15px] font-semibold text-accent sm:text-base">
                {job.company}
              </p>
              <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.65] text-bone/70">
                {job.summary}
              </p>

              <ul className="mt-4 max-w-[72ch] space-y-2.5">
                {job.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-[14.5px] leading-[1.65] text-bone/75 sm:text-[15px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.6em] size-1 shrink-0 bg-accent"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.12em] text-bone/45">
                {job.stack.join(" · ")}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
