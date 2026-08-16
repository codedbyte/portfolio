import { portfolioData } from '@/data/portfolio';
import { Reveal } from '@/components/ui/Reveal';

export function TechStack() {
  const { techStack } = portfolioData;

  // Helper to render the inline editorial list for categories
  const renderCategoryList = (technologies: string[], highlightPrimary = true) => (
    <p className="text-sm md:text-base leading-loose">
      {technologies.map((tech, i) => (
        <span key={tech} className="inline-block hover:opacity-80 transition-opacity cursor-default">
          <span className={highlightPrimary && techStack.primary.includes(tech) ? 'text-foreground font-medium' : 'text-muted'}>
            {tech}
          </span>
          {i < technologies.length - 1 && <span className="mx-3 text-border/60">·</span>}
        </span>
      ))}
    </p>
  );

  return (
    <section id="tech-stack" className="relative py-24 md:py-32 w-full bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        {/* Section Header */}
        <Reveal>
          <div className="mb-20 md:mb-32 max-w-2xl">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground tracking-tight mb-6">
              What I Work With
            </h2>
            <p className="text-muted text-sm md:text-base leading-relaxed">
              My growing toolkit, shaped by building products, experimenting with different technologies, and going deeper into backend engineering.
            </p>
          </div>
        </Reveal>

        {/* Primary Technologies - Typographic Art Direction */}
        <div className="mb-24 md:mb-40">
          <div className="flex flex-col gap-6 md:gap-8">
            
            <div className="flex flex-col md:flex-row md:justify-between items-start md:items-end w-full gap-4 md:gap-0">
              <Reveal delay={100} className="w-full md:w-auto">
                <h3 className="font-serif text-5xl md:text-7xl lg:text-8xl text-foreground tracking-tighter hover:opacity-70 transition-opacity cursor-default">
                  JavaScript
                </h3>
              </Reveal>
              <Reveal delay={200} className="w-full md:w-auto">
                <h3 className="font-serif text-4xl md:text-6xl lg:text-7xl text-foreground/80 tracking-tight hover:opacity-100 transition-opacity cursor-default md:pr-12 lg:pr-24">
                  TypeScript
                </h3>
              </Reveal>
            </div>
            
            <div className="flex flex-col md:flex-row items-start md:items-center justify-center w-full mt-4 md:mt-12 gap-6 md:gap-24 lg:gap-32">
              <Reveal delay={300} className="w-full md:w-auto">
                <h3 className="font-serif text-5xl md:text-7xl lg:text-8xl text-foreground/90 tracking-tighter hover:opacity-70 transition-opacity cursor-default md:pl-12 lg:pl-32">
                  NestJS
                </h3>
              </Reveal>
              <Reveal delay={400} className="w-full md:w-auto">
                <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground/70 tracking-tight hover:opacity-100 transition-opacity cursor-default mt-4 md:mt-0">
                  PostgreSQL
                </h3>
              </Reveal>
            </div>

          </div>
        </div>

        {/* Categorized Tech Stack */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 lg:gap-8 mb-24 md:mb-32">
          
          <div className="md:col-span-6 lg:col-span-5">
             <Reveal delay={200}>
               <div className="mb-12 md:mb-16">
                 <h4 className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-foreground/40 font-medium mb-4">
                   Frontend
                 </h4>
                 {renderCategoryList(techStack.categories.frontend)}
               </div>
             </Reveal>

             <Reveal delay={300}>
               <div>
                 <h4 className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-foreground/40 font-medium mb-4">
                   Languages
                 </h4>
                 {renderCategoryList(techStack.categories.languages, false)}
               </div>
             </Reveal>
          </div>

          <div className="md:col-span-6 lg:col-span-6 lg:col-start-7">
             <Reveal delay={300}>
               <div className="mb-12 md:mb-16">
                 <h4 className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-foreground/40 font-medium mb-4">
                   Backend
                 </h4>
                 {renderCategoryList(techStack.categories.backend)}
               </div>
             </Reveal>

             <Reveal delay={400}>
               <div className="mb-12 md:mb-16">
                 <h4 className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-foreground/40 font-medium mb-4">
                   Databases & Data
                 </h4>
                 {renderCategoryList(techStack.categories.databases)}
               </div>
             </Reveal>

             <Reveal delay={500}>
               <div>
                 <h4 className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-foreground/40 font-medium mb-4">
                   Tools & Infrastructure
                 </h4>
                 {renderCategoryList(techStack.categories.tools, false)}
               </div>
             </Reveal>
          </div>

        </div>

        {/* Current & Future Direction */}
        <Reveal delay={200}>
          <div className="pt-12 border-t border-border/40 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
             <p className="text-foreground/90 font-serif text-lg md:text-xl max-w-xl leading-relaxed">
               {techStack.currentFocus}
             </p>
             {techStack.futureDirection && (
               <span className="text-[9px] md:text-[10px] font-mono uppercase tracking-widest text-muted/50">
                 {techStack.futureDirection}
               </span>
             )}
          </div>
        </Reveal>

      </div>
    </section>
  );
}
