import { buildStructuredData } from "@/lib/structured-data";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { Skills } from "@/components/skills";

export default function Home() {
  const structuredData = buildStructuredData();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <main id="main" className="mx-auto w-full max-w-[1920px]">
        <Hero />
        <About />
        <Services />
        <Experience />
        <Projects />
        <Skills />
        <Faq />
      </main>

      <div className="mx-auto w-full max-w-[1920px]">
        <SiteFooter />
      </div>
    </>
  );
}
