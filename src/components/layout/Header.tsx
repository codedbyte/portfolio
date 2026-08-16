'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

const NAVIGATION = [
  { name: 'Home', href: '#home' },
  { name: 'Journey', href: '#journey' },
  { name: 'Projects', href: '#projects' },
  { name: 'Stack', href: '#tech-stack' },
  { name: 'Contact', href: '#contact' },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { socials } = portfolioData.contact;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      element.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      window.history.pushState(null, '', href);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
      }
    );

    const sections = NAVIGATION.map(item => document.getElementById(item.href.substring(1))).filter(Boolean);
    sections.forEach(section => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach(section => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header 
        className={`sticky top-0 z-[60] transition-colors duration-300 w-full ${
          scrolled || isMobileMenuOpen
            ? 'bg-background/90 backdrop-blur-md border-b border-border/50 py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo/Name */}
          <Link 
            href="#home" 
            className="font-serif text-xl tracking-tight text-foreground hover:opacity-70 transition-opacity"
            onClick={(e) => handleNavClick(e, '#home')}
          >
            codedbyte
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex flex-1 items-center justify-center">
            <ul className="flex items-center gap-10 text-sm font-medium">
              {NAVIGATION.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <li key={item.name}>
                    <Link 
                      href={item.href} 
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`relative py-2 transition-colors duration-300 ${isActive ? 'text-foreground' : 'text-muted hover:text-foreground'}`}
                    >
                      {item.name}
                      {isActive && (
                        <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-foreground/50 transition-all duration-300" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          
          {/* Desktop Socials */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href={socials.github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground transition-colors" aria-label="GitHub">
              GitHub
            </Link>
            <Link href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground transition-colors" aria-label="LinkedIn">
              LinkedIn
            </Link>
            <Link href={socials.x} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground transition-colors" aria-label="X">
              X
            </Link>
            <Link href={socials.instagram} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground transition-colors" aria-label="Instagram">
              Instagram
            </Link>
            <Link href={portfolioData.contact.pullstack} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground transition-colors inline-flex items-center gap-0.5" aria-label="Pullstack">
              Pullstack
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 -mr-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" strokeWidth={1.5} /> : <Menu className="w-6 h-6" strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Dropdown */}
      <div 
        className={`md:hidden fixed inset-0 bg-background z-50 transition-opacity duration-300 overflow-y-auto ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col min-h-[100dvh] pt-32 px-8 pb-12">
          <nav className="flex flex-col gap-8 mb-16">
            {NAVIGATION.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <Link 
                  key={item.name}
                  href={item.href} 
                  className={`text-3xl font-serif tracking-tight transition-colors ${isActive ? 'text-foreground' : 'text-muted hover:text-foreground'}`}
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="h-[1px] w-full bg-border/40 mb-12"></div>
          
          <div className="flex flex-wrap gap-8 text-sm font-medium">
            <Link href={socials.github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground transition-colors" aria-label="GitHub">
              GitHub
            </Link>
            <Link href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground transition-colors" aria-label="LinkedIn">
              LinkedIn
            </Link>
            <Link href={socials.x} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground transition-colors" aria-label="X">
              X
            </Link>
            <Link href={socials.instagram} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground transition-colors" aria-label="Instagram">
              Instagram
            </Link>
            <Link href={portfolioData.contact.pullstack} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground transition-colors inline-flex items-center gap-0.5" aria-label="Pullstack">
              Pullstack
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
