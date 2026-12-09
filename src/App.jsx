import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenisGsap } from './hooks/useLenisGsap';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import BeyondCodeSection from './components/BeyondCodeSection';
import ContactSection from './components/ContactSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef(null);
  const { scrollToSection } = useLenisGsap();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal-block').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="top" ref={rootRef} className="min-h-screen bg-[var(--color-cream)]">
      {/* Skip link for keyboard & screen-reader users */}
      <a
        href="#main-content"
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          scrollToSection('#main-content');
          document.getElementById('main-content')?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#0E0E0E] focus:text-[#FFFFFF] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <HeroSection onNavigate={scrollToSection} />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <AboutSection />
        <ProjectsSection />
        <BeyondCodeSection />
        <ExperienceSection />
        <SkillsSection />
        <EducationSection />
      </main>

      <ContactSection onNavigate={scrollToSection} />
    </div>
  );
}
