import Image from "next/image";
import { siteConfig } from "@/content/site";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate ml-[calc(50%_-_50vw)] flex min-h-[100svh] w-screen max-w-none flex-col justify-end overflow-hidden border-b border-line/60"
    >
      <picture className="absolute inset-0">
        <source
          media="(max-width: 767px)"
          srcSet="/images/derick-rono-hero-mobile.jpg"
        />
        <Image
          src="/images/derick-rono-hero.jpg"
          alt="Portrait of Derick Rono, backend and AI software engineer in Nairobi."
          fill
          fetchPriority="high"
          quality={90}
          sizes="100vw"
          className="object-cover object-[70%_30%] brightness-[1.45] contrast-[1.03] saturate-[1.02]"
        />
      </picture>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink/50" />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(232,93,4,0.32),transparent_48%)] mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,8,8,0.82)_0%,rgba(8,8,8,0.12)_26%,rgba(8,8,8,0.3)_52%,rgba(8,8,8,0.9)_82%,#080808_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(8,8,8,0.7)_0%,rgba(8,8,8,0.18)_48%,transparent_72%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1920px] px-5 pb-6 pt-24 md:px-8 md:pb-8 lg:px-12">
        <div className="animate-rise">
          <p className="label flex items-center gap-2 text-accent">
            <span className="size-1.5 bg-accent" aria-hidden="true" />
            {siteConfig.role}
          </p>
          <h1
            id="hero-title"
            className="mt-3 text-[clamp(2.75rem,11vw,11.5rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.06em] text-bone"
          >
            {siteConfig.name}
          </h1>
        </div>

        <div className="animate-fade mt-8 grid gap-5 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] sm:items-start sm:gap-10">
          <p className="max-w-[48ch] text-[15px] leading-[1.6] text-bone/85 sm:text-base">
            {siteConfig.heroStatement}
          </p>

          <div className="flex flex-col gap-2.5 sm:items-end sm:text-right">
            <a
              href={`mailto:${siteConfig.email}`}
              className="break-all text-[clamp(1.125rem,2.1vw,1.6rem)] font-semibold leading-tight tracking-[-0.02em] text-bone underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
            >
              {siteConfig.email}
            </a>
            <a
              href={`tel:${siteConfig.phoneHref}`}
              className="text-base font-medium text-bone/80 transition-colors hover:text-accent"
            >
              {siteConfig.phone}
            </a>
            <p className="label text-bone/60">
              {siteConfig.city}, {siteConfig.countryName} · {siteConfig.secondCity}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
