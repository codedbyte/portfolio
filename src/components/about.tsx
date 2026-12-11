import { siteConfig } from "@/content/site";
import { ArrowUpRight } from "./icons";

const facts = [
  { label: "Current role", value: "Founder & Lead Backend / AI Engineer, Pullstack" },
  { label: "Based in", value: "Nairobi, Kenya" },
  { label: "Experience", value: "3+ years across marketplaces, media & client platforms" },
  {
    label: "Education",
    value: "BSc Software Engineering, Multimedia University of Kenya",
  },
  {
    label: "Certifications",
    value: "freeCodeCamp, Moringa School, Udemy",
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="reveal border-b border-line/60 px-5 py-14 md:px-8 md:py-20 lg:px-12 lg:py-24"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="label flex items-center gap-3 text-accent"><span aria-hidden="true" className="h-px w-10 shrink-0 bg-accent" />About</p>
        <p className="label flex items-center gap-2 text-bone/55">
          <span className="size-1 bg-accent" aria-hidden="true" />
          {siteConfig.city}, {siteConfig.countryName}
        </p>
      </div>

      <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h2
            id="about-title"
            className="max-w-[24ch] text-balance text-[clamp(1.7rem,3.2vw,3rem)] font-bold leading-[1.12] tracking-[-0.03em] text-bone"
          >
            {siteConfig.about.lead}
          </h2>

          <p className="mt-5 max-w-[62ch] text-[15px] leading-[1.7] text-bone/70 sm:text-base">
            {siteConfig.about.body}
          </p>
          <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.7] text-bone/70 sm:text-base">
            {siteConfig.summary}
          </p>

          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-3 sm:gap-6">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="label text-bone/50">{stat.label}</dt>
                <dd className="mt-1.5 text-[clamp(1.5rem,2.4vw,2.25rem)] font-bold leading-none tracking-[-0.04em] text-bone">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div>
            <p className="label text-bone/50">At a glance</p>

            <dl className="mt-5 space-y-5">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="label text-[9px] text-bone/45">{fact.label}</dt>
                  <dd className="mt-1 text-[14px] leading-[1.5] text-bone/85 sm:text-[15px]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-9">
              <p className="label text-bone/50">Start a conversation</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-2 block break-all text-[16px] font-semibold text-bone transition-colors hover:text-accent"
              >
                {siteConfig.email}
              </a>
              <a
                href={`tel:${siteConfig.phoneHref}`}
                className="mt-1 block text-[16px] text-bone/70 transition-colors hover:text-accent"
              >
                {siteConfig.phone}
              </a>
              <a
                href="#experience"
                className="group mt-4 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-accent transition-colors hover:text-bone"
              >
                See experience
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
