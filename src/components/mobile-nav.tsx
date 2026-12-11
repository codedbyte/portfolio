"use client";

import { useEffect, useRef, useState } from "react";
import { navigation, siteConfig } from "@/content/site";
import { LocalClock } from "./local-clock";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        className="label border border-line px-2.5 py-1.5 text-[10px] text-bone/75 transition-colors hover:border-accent hover:text-accent md:hidden"
      >
        Menu
      </button>

      {open ? (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[90] flex flex-col bg-ink px-5 py-5 md:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-extrabold uppercase tracking-[0.1em] text-bone">
              {siteConfig.firstName}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setOpen(false)}
              className="label border border-line px-2.5 py-1.5 text-[10px] text-bone/75 transition-colors hover:border-accent hover:text-accent"
            >
              Close ✕
            </button>
          </div>

          <nav aria-label="Mobile primary navigation" className="mt-10 flex flex-col">
            {navigation.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-line py-3.5 text-[clamp(2rem,11vw,3.4rem)] font-extrabold uppercase leading-none tracking-[-0.04em] text-bone transition-colors hover:text-accent"
              >
                {item.label}
                <span className="label text-[9px] text-bone/35">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-auto border-t border-line pt-5">
            <p className="label text-[9px] text-bone/45">Get in touch</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 block break-all text-[17px] font-semibold text-bone transition-colors hover:text-accent"
            >
              {siteConfig.email}
            </a>
            <a
              href={`tel:${siteConfig.phoneHref}`}
              className="mt-1 block text-[17px] text-bone/75 transition-colors hover:text-accent"
            >
              {siteConfig.phone}
            </a>
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-3">
              <p className="label text-[9px] text-bone/45">
                {siteConfig.city}, {siteConfig.countryName}
              </p>
              <p className="label flex items-center gap-2 text-[9px] text-bone/60">
                <span className="size-1.5 bg-accent" aria-hidden="true" />
                <LocalClock />
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
