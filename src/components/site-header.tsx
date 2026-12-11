"use client";

import { useEffect, useState } from "react";
import { navigation, siteConfig } from "@/content/site";
import { LocalClock } from "./local-clock";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Transparent while the navbar sits over the hero (first viewport),
      // solid blurred background once the hero has scrolled past.
      setSolid(window.scrollY > window.innerHeight - 90);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid
          ? "border-b border-line/60 bg-ink/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto grid w-full max-w-[1920px] grid-cols-[1fr_auto] items-center gap-4 px-5 py-5 md:grid-cols-[1fr_auto_1fr] md:px-8 lg:px-12">
        <a
          href="#top"
          className="justify-self-start text-[14px] font-extrabold uppercase tracking-[0.1em] text-bone transition-colors hover:text-accent"
          aria-label={`${siteConfig.name} home`}
        >
          {siteConfig.firstName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 md:flex lg:gap-7"
        >
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group relative text-[11px] font-medium uppercase tracking-[0.12em] text-bone/75 transition-colors hover:text-bone"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-[width] duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="label flex items-center gap-2.5 justify-self-end text-[10px] text-bone/70">
          <span className="size-1.5 animate-pulse bg-accent" aria-hidden="true" />
          <span className="hidden lg:inline">
            {siteConfig.city} ({siteConfig.country})
          </span>
          <LocalClock />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
