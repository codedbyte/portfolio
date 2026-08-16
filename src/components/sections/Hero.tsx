import Image from 'next/image';
import { portfolioData } from '@/data/portfolio';
import { Reveal } from '@/components/ui/Reveal';

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] flex flex-col justify-center pt-28 pb-16 overflow-hidden">
      {/* Subtle decorative elements */}
      <div className="absolute top-[15%] right-[5%] w-64 h-64 bg-accent/30 rounded-full blur-[80px] -z-10 pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-72 h-72 bg-border/50 rounded-full blur-[100px] -z-10 pointer-events-none" />

      {/* Decorative vertical lines */}
      <div className="hidden lg:block absolute top-0 bottom-0 left-[33%] w-[1px] bg-border/40 -z-10" />
      <div className="hidden lg:block absolute top-0 bottom-0 right-[33%] w-[1px] bg-border/40 -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* 1. Introduction (Left) */}
          <div className="lg:col-span-4 flex flex-col justify-center order-2 lg:order-1 lg:pr-4">
            <Reveal delay={100}>
              <div className="space-y-6">
                <h1 className="font-serif text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.1] tracking-tight text-foreground">
                  Derick <br className="hidden lg:block" />
                  <span className="italic opacity-90">Rono</span>
                </h1>

                <h2 className="text-lg md:text-xl font-serif text-foreground/80">
                  Software Engineering Student <br />
                  Backend-Focused Developer
                </h2>

                <div className="w-12 h-[1px] bg-border my-6"></div>

                <p className="text-muted leading-relaxed text-sm md:text-base max-w-sm">
                  I&apos;m a 3rd-year Software Engineering student at Multimedia University of Kenya, leaning toward backend engineering. I enjoy building useful products and learning through hands-on projects.
                </p>
              </div>
            </Reveal>
          </div>

          {/* 2. Portrait (Center/Dominant) */}
          <div className="lg:col-span-4 grid place-items-center order-1 lg:order-2">
            <Reveal delay={200}>
              <div className="relative mx-auto mb-6 lg:mb-12 w-[280px] h-[360px] md:w-[320px] md:h-[420px] lg:w-[300px] lg:h-[400px] xl:w-[360px] xl:h-[480px]">
                {/* Pill shape frame */}
                <div className="absolute inset-0 border border-border/80 rounded-[200px] p-2 md:p-3 transition-transform duration-700 hover:scale-[1.02]">
                  <div className="relative w-full h-full rounded-[200px] overflow-hidden bg-accent/20">
                    <Image
                      src="/images/developer.jpg"
                      alt="Derick Rono"
                      fill
                      className="object-cover"
                      priority
                      sizes="(max-width: 768px) 280px, (max-width: 1024px) 320px, (max-width: 1280px) 300px, 360px"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* 3. Metadata (Right) */}
          <div className="lg:col-span-4 flex flex-col gap-6 md:gap-8 order-3 lg:order-3 lg:pl-12 justify-center mt-8 lg:mt-0">
            <Reveal delay={300}>
              <div className="flex flex-col gap-6 md:gap-8">
                <InfoBlock label="Focus" value="Backend & Full-Stack Development" />
                <InfoBlock label="Education" value="Software Engineering" />
                <InfoBlock label="University" value={portfolioData.personalInfo.university} />
                <InfoBlock label="Year" value="3rd Year" />
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <h3 className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-muted mb-1.5 md:mb-2 font-medium">
        {label}
      </h3>
      <p className="font-serif text-foreground text-sm md:text-base leading-snug">
        {value}
      </p>
    </div>
  );
}
