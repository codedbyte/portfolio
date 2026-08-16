import { portfolioData } from '@/data/portfolio';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

export function Contact() {
  const { contact } = portfolioData;

  return (
    <section id="contact" className="relative py-32 md:py-48 w-full bg-foreground/[0.02] border-t border-border/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Header */}
          <Reveal delay={100}>
            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-foreground tracking-tighter mb-8 md:mb-10 leading-[1.1]">
              Let&apos;s Work<br className="hidden md:block" /> Together
            </h2>
          </Reveal>

          <Reveal delay={200}>
            <p className="text-muted text-base md:text-xl leading-relaxed max-w-lg md:max-w-xl mb-16 md:mb-24">
              Have an idea worth building? I&apos;m interested in working together on thoughtful software products and projects.
            </p>
          </Reveal>

          {/* Primary Email CTA */}
          <Reveal delay={300}>
            <div className="mb-24 md:mb-40 w-full flex justify-center">
              <a 
                href={`mailto:${contact.email}`}
                className="group inline-flex items-baseline gap-2 md:gap-4 text-2xl md:text-4xl lg:text-5xl font-serif text-foreground hover:text-foreground/70 transition-colors border-b border-foreground/20 hover:border-foreground/50 pb-2 md:pb-3 max-w-full overflow-hidden"
                aria-label="Send an email to Derick Rono"
              >
                <span className="truncate">{contact.email}</span>
                <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8 text-muted group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform flex-shrink-0" strokeWidth={1} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Socials & Links */}
          <Reveal delay={400}>
            <div className="w-full flex flex-col items-center space-y-20 md:space-y-24">
              
              {/* Horizontal Social Links */}
              <ul className="flex flex-wrap justify-center gap-x-8 gap-y-6 md:gap-x-12">
                <li>
                  <a href={contact.socials.github} target="_blank" rel="noopener noreferrer" className="text-sm md:text-base text-muted hover:text-foreground transition-colors font-medium">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={contact.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm md:text-base text-muted hover:text-foreground transition-colors font-medium">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={contact.socials.x} target="_blank" rel="noopener noreferrer" className="text-sm md:text-base text-muted hover:text-foreground transition-colors font-medium">
                    X
                  </a>
                </li>
                <li>
                  <a href={contact.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-sm md:text-base text-muted hover:text-foreground transition-colors font-medium">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href={contact.socials.leetcode} target="_blank" rel="noopener noreferrer" className="text-sm md:text-base text-muted hover:text-foreground transition-colors font-medium">
                    LeetCode
                  </a>
                </li>
              </ul>

              {/* Pullstack (Larger Projects) */}
              <div className="flex flex-col items-center">
                <a href={contact.pullstack} target="_blank" rel="noopener noreferrer" className="group/pullstack flex flex-col items-center text-center">
                  <span className="text-lg md:text-xl font-serif text-foreground group-hover:text-foreground/70 transition-colors">
                    Pullstack
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] md:text-xs uppercase tracking-[0.2em] text-muted mt-3 group-hover:text-muted/80 transition-colors">
                    Larger Projects
                    <ArrowUpRight className="w-3 h-3 group-hover/pullstack:translate-x-0.5 group-hover/pullstack:-translate-y-0.5 transition-transform" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </a>
              </div>

            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
