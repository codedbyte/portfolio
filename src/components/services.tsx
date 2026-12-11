import { siteConfig } from "@/content/site";
import { ArrowUpRight } from "./icons";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="reveal border-b border-line/60 px-5 py-14 md:px-8 md:py-20 lg:px-12 lg:py-24"
    >
      <div>
        <div>
          <p className="label flex items-center gap-3 text-accent"><span aria-hidden="true" className="h-px w-10 shrink-0 bg-accent" />Services</p>
          <h2
            id="services-title"
            className="mt-3 max-w-[16ch] text-[clamp(2rem,4.4vw,4rem)] font-bold leading-[0.95] tracking-[-0.04em] text-bone"
          >
            How I can help
          </h2>
        </div>
      </div>

      <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {siteConfig.services.map((service, index) => (
          <article
            key={service.title}
            className="group flex flex-col"
          >
            <span aria-hidden="true" className="mb-4 h-px w-8 bg-bone/25 transition-colors duration-300 group-hover:bg-accent" />
            <div className="flex items-start justify-between gap-4">
              <h3 className="max-w-[30ch] text-[clamp(1.05rem,1.6vw,1.3rem)] font-bold leading-[1.25] tracking-[-0.01em] text-bone transition-colors duration-300 group-hover:text-accent">
                {service.title}
              </h3>
              <span className="label shrink-0 text-[9px] text-bone/30">
                0{index + 1}
              </span>
            </div>
            <p className="mt-3 max-w-[52ch] text-[14.5px] leading-[1.65] text-bone/60">
              {service.description}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[46ch] text-[14px] leading-[1.6] text-bone/55">
          Not sure where your project fits? Tell me what you&apos;re building and
          I&apos;ll point you in the right direction.
        </p>
        <a
          href={`mailto:${siteConfig.email}?subject=Project%20inquiry`}
          className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-full border border-bone/25 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone transition-colors hover:border-accent hover:bg-accent hover:text-ink"
        >
          Tell me what you&apos;re building
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}
