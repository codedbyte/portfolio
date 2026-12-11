import { navigation, siteConfig } from "@/content/site";
import { ArrowRight, ArrowUpRight } from "./icons";

export function SiteFooter() {
  return (
    <footer id="contact">
      {/* Contact call to action */}
      <div className="px-5 py-14 md:px-8 md:py-16 lg:px-12 lg:py-20">
        <div>
          <p className="label flex items-center gap-3 text-accent"><span aria-hidden="true" className="h-px w-10 shrink-0 bg-accent" />Contact</p>
          <h2 className="mt-4 max-w-[18ch] text-balance text-[clamp(2rem,4.6vw,4.25rem)] font-bold leading-[0.96] tracking-[-0.04em] text-bone">
            Let&apos;s build something dependable.
          </h2>
          <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.7] text-bone/65 sm:text-base">
            Have a backend, AI, or product problem worth solving? Tell me what
            you&apos;re building and I&apos;ll come back with a clear next step.
          </p>

          <div className="mt-10">
            <p className="label text-bone/45">Email</p>
            <a
              href={`mailto:${siteConfig.email}?subject=Project%20inquiry`}
              className="mt-1.5 block break-all text-[clamp(1.25rem,2.4vw,1.9rem)] font-semibold leading-tight tracking-[-0.02em] text-bone underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
            >
              {siteConfig.email}
            </a>

            <p className="label mt-6 text-bone/45">Phone</p>
            <a
              href={`tel:${siteConfig.phoneHref}`}
              className="mt-1.5 block text-[clamp(1.125rem,2vw,1.5rem)] font-semibold text-bone transition-colors hover:text-accent"
            >
              {siteConfig.phone}
            </a>

            <p className="mt-5 text-[14px] leading-[1.6] text-bone/55">
              {siteConfig.city}, {siteConfig.countryName} · {siteConfig.secondCity}
            </p>
          </div>
        </div>
      </div>

      {/* Professional footer */}
      <div className="px-5 py-12 md:px-8 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1.1fr_1fr] lg:gap-12">
          <div>
            <p className="text-[15px] font-extrabold uppercase tracking-[0.1em] text-bone">
              {siteConfig.name}
            </p>
            <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              {siteConfig.role}
            </p>
            <p className="mt-4 max-w-[40ch] text-[14px] leading-[1.65] text-bone/60">
              Backend and AI engineering from Nairobi, Kenya. Scalable APIs,
              distributed systems, and LLM workflows for startups, agencies,
              and client products.
            </p>
            <a
              href={siteConfig.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-bone/80 transition-colors hover:text-accent"
            >
              {siteConfig.company}
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <nav aria-label="Footer navigation">
            <p className="label text-bone/45">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[14px] text-bone/65 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label text-bone/45">Services</p>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.services.map((service) => (
                <li key={service.title}>
                  <a
                    href="#services"
                    className="text-[13.5px] leading-snug text-bone/65 transition-colors hover:text-accent"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label text-bone/45">Get in touch</p>
            <ul className="mt-4 space-y-3 text-[14px]">
              <li>
                <a
                  href={`mailto:${siteConfig.email}?subject=Project%20inquiry`}
                  className="break-all font-medium text-bone/80 transition-colors hover:text-accent"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phoneHref}`}
                  className="font-medium text-bone/80 transition-colors hover:text-accent"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="text-bone/55">
                {siteConfig.city}, {siteConfig.countryName} · {siteConfig.secondCity}
              </li>
            </ul>
            <a
              href={`mailto:${siteConfig.email}?subject=Project%20inquiry`}
              className="group mt-6 inline-flex items-center gap-2.5 rounded-full border border-bone/25 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone transition-colors hover:border-accent hover:bg-accent hover:text-ink"
            >
              Start a project
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col gap-2 border-t border-line px-5 py-5 sm:flex-row sm:items-center md:px-8 lg:px-12">
        <p className="label text-[9px] text-bone/45">
          © 2026 {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
