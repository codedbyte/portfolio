'use client';

import { portfolioData } from '@/data/portfolio';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { name } = portfolioData.personalInfo;
  const { socials, pullstack } = portfolioData.contact;

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ 
      top: 0, 
      behavior: prefersReducedMotion ? 'auto' : 'smooth' 
    });
  };

  return (
    <footer className="w-full bg-background border-t border-border/40 py-12 md:py-16 overflow-hidden">
      <Reveal>
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 lg:gap-0">
          
          {/* Left Side: Identity & Links */}
          <div className="flex flex-col space-y-8 md:space-y-10">
            <div className="flex flex-col space-y-3 md:space-y-4">
              <span className="font-serif text-2xl md:text-3xl text-foreground">
                {name}
              </span>
              <span className="text-[10px] md:text-xs text-muted uppercase tracking-[0.15em] font-medium leading-relaxed max-w-sm">
                Full-Stack Developer
              </span>
            </div>

            {/* Compact Link Row */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs md:text-sm text-muted">
              <a href={socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors font-medium">GitHub</a>
              <span className="text-border/60">·</span>
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors font-medium">LinkedIn</a>
              <span className="text-border/60">·</span>
              <a href={socials.x} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors font-medium">X</a>
              <span className="text-border/60">·</span>
              <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors font-medium">Instagram</a>
              <span className="text-border/60">·</span>
              <a href={socials.leetcode} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors font-medium">LeetCode</a>
              <span className="text-border/60">·</span>
              <a href={pullstack} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors font-medium inline-flex items-center gap-0.5">
                Pullstack
                <ArrowUpRight className="w-3 h-3" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Side: Copyright & Back to Top */}
          <div className="flex flex-col items-start lg:items-end space-y-6 md:space-y-8">
            
            <button 
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 text-xs md:text-sm text-foreground hover:text-foreground/70 transition-colors font-medium focus:outline-none focus-visible:ring-1 focus-visible:ring-foreground/30 focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-sm"
              aria-label="Scroll back to top of the page"
            >
              Back to top
              <ArrowUp className="w-3.5 h-3.5 text-muted group-hover:-translate-y-0.5 transition-transform" strokeWidth={1.5} aria-hidden="true" />
            </button>
            
            <div className="text-[10px] md:text-xs text-muted/60 tracking-wider">
              &copy; {currentYear} {name}. All rights reserved.
            </div>
            
          </div>

        </div>
      </Reveal>
    </footer>
  );
}
