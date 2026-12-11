import { faq, siteConfig } from "@/content/site";
import { ArrowRight, ArrowUpRight } from "./icons";

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="reveal border-b border-line/60 px-5 py-14 md:px-8 md:py-20 lg:px-12 lg:py-24"
    >
      <div>
        <div>
          <p className="label flex items-center gap-3 text-accent"><span aria-hidden="true" className="h-px w-10 shrink-0 bg-accent" />FAQ</p>
          <h2
            id="faq-title"
            className="mt-3 max-w-[16ch] text-[clamp(2rem,4.4vw,4rem)] font-bold leading-[0.95] tracking-[-0.04em] text-bone"
          >
            Questions people ask
          </h2>
        </div>
      </div>

      <div className="mt-8 grid">
        {faq.map((item) => (
          <details
            key={item.question}
            className="group border-b border-bone/10"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
              <h3 className="text-[clamp(1.05rem,1.6vw,1.25rem)] font-bold leading-[1.3] tracking-[-0.01em] text-bone transition-colors duration-300 group-hover:text-accent group-open:text-accent">
                {item.question}
              </h3>
              <ArrowRight
                aria-hidden="true"
                className="size-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-90"
              />
            </summary>
            <p className="max-w-[72ch] pb-6 text-[14.5px] leading-[1.7] text-bone/65 sm:text-[15px]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[48ch] text-[14px] leading-[1.6] text-bone/55">
          Still have a question? Email{" "}
          <a
            href={`mailto:${siteConfig.email}?subject=Question%20for%20Derick%20Rono`}
            className="font-semibold text-bone underline decoration-accent decoration-2 underline-offset-2 transition-colors hover:text-accent"
          >
            {siteConfig.email}
          </a>{" "}
          or call {siteConfig.phone}.
        </p>
        <a
          href="#contact"
          className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-full border border-bone/25 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone transition-colors hover:border-accent hover:bg-accent hover:text-ink"
        >
          Contact Derick
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}
