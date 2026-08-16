import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import type { Project } from '@/types/portfolio';
import { Reveal } from '@/components/ui/Reveal';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  // Alternate column order on desktop for an asymmetric zig-zag editorial feel
  const isEven = index % 2 === 1;
  
  return (
    <article className="group flex flex-col lg:grid lg:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-center">
      
      {/* Image Column */}
      <div className={`lg:col-span-7 w-full ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
        <Reveal delay={80}>
          <div className="relative w-full overflow-hidden rounded-2xl border border-border/50 group-hover:border-border/80 transition-colors duration-700 bg-accent/5">
            <Image
              src={project.image}
              alt={project.imageAlt}
              width={project.imageWidth}
              height={project.imageHeight}
              className="h-auto w-full object-contain transform transition-transform duration-700 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 60vw"
              priority={index === 0}
            />
          </div>
        </Reveal>
      </div>
      
      {/* Content Column */}
      <div className={`lg:col-span-5 flex flex-col w-full ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
        <Reveal delay={140}>
          {/* Header (Number & Category) */}
          <div className="flex justify-between items-end border-b border-border/40 pb-4 mb-6 md:mb-8">
            <span className="text-sm md:text-base font-serif text-muted">
              {project.number}
            </span>
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-muted font-medium">
              {project.category}
            </span>
          </div>
          
          <div className="flex flex-col space-y-6 md:space-y-8">
            {/* Title & Description */}
            <div className="space-y-4 md:space-y-6">
              <h3 className="font-serif text-3xl md:text-4xl text-foreground leading-tight">
                {project.title}
              </h3>
              <p className="text-muted text-sm md:text-base leading-relaxed">
                {project.description}
              </p>
            </div>
            
            {/* Technologies */}
            <div className="space-y-3 md:space-y-4">
              <h4 className="text-[10px] uppercase tracking-[0.2em] text-foreground/50 font-medium">
                Technologies
              </h4>
              <ul className="flex flex-wrap gap-2 md:gap-3">
                {project.technologies.map(tech => (
                  <li key={tech} className="text-[11px] md:text-xs text-muted/90 border border-border/60 rounded-full px-3 py-1.5">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Links */}
            <div className="flex flex-wrap gap-6 md:gap-8 pt-4">
              {project.githubUrl && (
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-foreground/70 transition-colors"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  View on GitHub
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform duration-300" strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
              {project.liveUrl && (
                <a 
                  href={project.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-foreground/70 transition-colors"
                  aria-label={`View ${project.title} live project`}
                >
                  Live Project
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform duration-300" strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  );
}

export function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="relative py-24 md:py-32 w-full bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        {/* Section Header */}
        <Reveal>
          <div className="mb-20 md:mb-32 max-w-2xl">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground tracking-tight mb-6">
              Things I&apos;ve Built
            </h2>
            <p className="text-muted text-sm md:text-base leading-relaxed">
              A selection of projects I&apos;ve built while exploring full-stack development, backend engineering, and product development.
            </p>
          </div>
        </Reveal>

        {/* Projects List */}
        <div className="flex flex-col space-y-32 md:space-y-48">
          {projects.filter(p => p.isFeatured).map((project, index) => (
            <Reveal key={project.id} delay={0}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>

        {/* Section Footer / More Projects Link */}
        <Reveal>
          <div className="mt-32 md:mt-40 pt-12 border-t border-border/40 flex justify-center">
            <a 
              href="https://github.com/codedbyte" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group/more inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors"
              aria-label="View more projects on GitHub"
            >
              View more on GitHub
              <ArrowUpRight className="w-4 h-4 opacity-70 group-hover/more:-translate-y-0.5 group-hover/more:translate-x-0.5 transition-transform duration-300" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
        
      </div>
    </section>
  );
}
