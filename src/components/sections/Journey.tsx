import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { Reveal } from '@/components/ui/Reveal';

export function Journey() {
  const { journey } = portfolioData;

  return (
    <section id="journey" className="relative py-24 md:py-32 w-full">
      {/* Top Divider */}
      <Reveal>
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full mb-20 md:mb-24">
          <div className="w-full h-[1px] bg-border/40"></div>
        </div>
      </Reveal>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative">
        {/* Subtle Decorative Element - abstract minimal line motif occupying negative space */}
        <div className="hidden lg:block absolute right-0 top-0 w-32 h-64 border-r-[1px] border-t-[1px] border-border/40 rounded-tr-[100px] -z-10 pointer-events-none opacity-50" />

        <Reveal delay={100}>
          <div className="mb-16 md:mb-20">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground tracking-tight">
              Education & Journey
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          
          {/* Column 1: Education */}
          <div className="lg:col-span-4 flex flex-col space-y-6">
            <Reveal delay={200}>
              <h3 className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-muted font-medium mb-2">
                Education
              </h3>
              <div className="flex flex-col space-y-3">
                <span className="text-xs md:text-sm text-muted">
                  {journey.education.startDate} — {journey.education.expectedEndDate}
                </span>
                <h4 className="font-serif text-lg md:text-xl text-foreground leading-snug">
                  {journey.education.program}
                </h4>
                <p className="text-foreground/90 font-medium text-sm">
                  {journey.education.institution}
                </p>
                <p className="text-muted text-sm pt-1">
                  {journey.education.currentStatus}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Column 2: Credentials */}
          <div className="lg:col-span-4 flex flex-col space-y-6">
            <Reveal delay={300}>
              <h3 className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-muted font-medium mb-2">
                Credentials
              </h3>
              <ul className="flex flex-col space-y-8">
                {journey.credentials.map((cred, index) => (
                  <li key={index} className="flex flex-col space-y-1.5 group">
                    <span className="text-xs md:text-sm text-muted">
                      {cred.date}
                    </span>
                    <h4 className="font-serif text-base md:text-lg text-foreground leading-snug transition-colors group-hover:text-foreground/80">
                      {cred.name}
                    </h4>
                    <p className="text-muted text-sm">
                      {cred.issuer}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Column 3: Current Direction */}
          <div className="lg:col-span-4 flex flex-col space-y-6">
            <Reveal delay={400}>
              <h3 className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-muted font-medium mb-2">
                Current Direction
              </h3>
              <div className="flex flex-col space-y-8">
                <div className="flex flex-col space-y-3">
                  <h4 className="font-serif text-lg md:text-xl text-foreground leading-snug">
                    Currently Building
                  </h4>
                  <p className="text-muted text-sm md:text-base leading-relaxed">
                    {journey.currentDirection.focusAreas}
                  </p>
                </div>

                <div className="w-8 h-[1px] bg-border/60"></div>

                <div className="flex flex-col space-y-3">
                  <a 
                    href={journey.currentDirection.founder.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 w-fit"
                    aria-label={`Visit ${journey.currentDirection.founder.company} website`}
                  >
                    <h4 className="font-serif text-lg md:text-xl text-foreground leading-snug group-hover:text-foreground/70 transition-colors">
                      {journey.currentDirection.founder.role} — {journey.currentDirection.founder.company}
                    </h4>
                    <ArrowUpRight 
                      className="w-4 h-4 text-muted group-hover:text-foreground/70 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300" 
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                  <p className="text-muted text-sm md:text-base leading-relaxed">
                    {journey.currentDirection.founder.description}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}
