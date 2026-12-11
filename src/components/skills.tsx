import { siteConfig } from "@/content/site";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="reveal border-b border-line/60 px-5 py-14 md:px-8 md:py-20 lg:px-12 lg:py-24"
    >
      <div>
        <div>
          <p className="label flex items-center gap-3 text-accent"><span aria-hidden="true" className="h-px w-10 shrink-0 bg-accent" />Skills</p>
          <h2
            id="skills-title"
            className="mt-3 text-[clamp(2rem,4.4vw,4rem)] font-bold leading-[0.95] tracking-[-0.04em] text-bone"
          >
            What I work with
          </h2>
        </div>
      </div>

      <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {siteConfig.skills.map((group) => (
          <div key={group.category}>
            <span aria-hidden="true" className="mb-3 block h-px w-8 bg-bone/25" />
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">
              {group.category}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="text-[13.5px] leading-snug text-bone/70"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
        <p className="label text-bone/45">Education</p>
        <div>
          <p className="text-[clamp(1.05rem,1.7vw,1.35rem)] font-bold leading-tight tracking-[-0.02em] text-bone">
            {siteConfig.education.degree}
          </p>
          <p className="mt-1 text-[15px] text-bone/60">
            {siteConfig.education.school} · {siteConfig.education.location}
          </p>

          <div className="mt-6">
            <p className="label text-[9px] text-bone/45">Certifications</p>
            <ul className="mt-3 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {siteConfig.certifications.map((certification) => (
                <li
                  key={`${certification.issuer}-${certification.name}`}
                  
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
                    {certification.issuer}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-[1.45] text-bone/85">
                    {certification.name}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
