'use client';

import { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  width?: 'fit-content' | '100%';
}

export function Reveal({ children, delay = 0, className = '', width = '100%' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hasRevealed, setHasRevealed] = useState(false);

  useEffect(() => {
    // Check reduced motion inside the effect to avoid hydration mismatches,
    // but don't cause synchronous re-renders if we don't have to
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      const timer = setTimeout(() => setHasRevealed(true), 0);
      return () => clearTimeout(timer);
    }

    if (typeof IntersectionObserver === 'undefined') {
      const fallbackTimer = setTimeout(() => setHasRevealed(true), 0);
      return () => clearTimeout(fallbackTimer);
    }

    const currentRef = ref.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasRevealed(true);
            if (currentRef) {
              observer.unobserve(currentRef);
            }
          }
        });
      },
      {
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1,
      }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <div ref={ref} style={{ width }} className={className}>
      <div
        style={{
          transitionDelay: `${delay}ms`,
        }}
        className={`reveal-element transition-all duration-700 ease-out ${
          hasRevealed
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-6 motion-reduce:opacity-100 motion-reduce:translate-y-0'
        }`}
      >
        {children}
      </div>
    </div>
  );
}
