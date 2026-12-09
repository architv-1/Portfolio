import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  FileDown,
  Menu,
  X,
} from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function HeroSection({ onNavigate }) {
  const heroRef = useRef(null);
  const firstWordRef = useRef(null);
  const lastWordRef = useRef(null);
  const dialogRef = useRef(null);
  const menuBtnRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-wordmark', {
        y: 24,
        duration: 0.6,
        stagger: 0.08,
        clearProps: 'transform',
      })
        .from(
          '.hero-portrait',
          {
            y: 22,
            duration: 0.7,
            clearProps: 'transform',
          },
          '-=0.45'
        )
        .from(
          '.hero-left-stagger',
          {
            y: 14,
            duration: 0.45,
            stagger: 0.06,
            clearProps: 'transform',
          },
          '-=0.5'
        )
        .from(
          '.hero-right-panel',
          {
            x: 18,
            duration: 0.55,
            clearProps: 'transform',
          },
          '-=0.55'
        )
        .from(
          '.hero-right-stagger',
          {
            y: 12,
            duration: 0.45,
            stagger: 0.06,
            clearProps: 'transform',
          },
          '-=0.4'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    const firstEl = firstWordRef.current;
    const lastEl = lastWordRef.current;
    if (!heroEl || !firstEl || !lastEl) return undefined;

    const handleMouseMove = (e) => {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(firstEl, {
        x: -xMove * 1.4,
        duration: 0.6,
        ease: 'power2.out',
        overwrite: 'auto',
      });
      gsap.to(lastEl, {
        x: xMove * 0.9,
        duration: 0.8,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const handleMouseLeave = () => {
      gsap.to([firstEl, lastEl], {
        x: 0,
        duration: 0.9,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    heroEl.addEventListener('mousemove', handleMouseMove);
    heroEl.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      heroEl.removeEventListener('mousemove', handleMouseMove);
      heroEl.removeEventListener('mouseleave', handleMouseLeave);
      gsap.set([firstEl, lastEl], { clearProps: 'transform' });
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (menuOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
      menuBtnRef.current?.focus();
    }
  }, [menuOpen]);

  const handleLinkClick = (e, href) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header
      ref={heroRef}
      className="hero-orange-surface px-2.5 pt-2.5 sm:px-3.5 sm:pt-3.5 lg:px-4 lg:pt-4 pb-0 min-h-screen lg:h-screen lg:min-h-[580px] lg:max-h-[960px] flex flex-col w-full overflow-hidden"
    >
      <h1 className="sr-only">
        {PERSONAL_INFO.fullName} — {PERSONAL_INFO.role}
      </h1>

      <div className="relative flex-1 w-full min-w-0 flex flex-col lg:flex-row gap-3 lg:gap-0 overflow-hidden">
        {/* LEFT SIDE: Orange editorial canvas + oversized ARCHIT / VERMA + Portrait */}
        <div className="relative flex-1 min-w-0 min-h-[540px] sm:min-h-[620px] lg:min-h-0 flex flex-col justify-between overflow-hidden">
          {/* Top bar */}
          <div className="relative z-30 flex items-center justify-between px-5 pt-3 sm:px-8 sm:pt-4 lg:px-10 lg:pt-5">
            <a
              href="#top"
              onClick={(e) => handleLinkClick(e, '#top')}
              className="inline-flex items-center gap-3 rounded-full py-1 pr-3 text-[#FFFFFF] hover:opacity-90 transition-opacity"
            >
              <img
                src="/images/avatar-thoughtful.webp"
                alt=""
                width="36"
                height="36"
                className="w-9.5 h-9.5 rounded-full object-cover object-center ring-2 ring-[#FFFAF5]/60 bg-[#F5EDE6]"
              />
              <span className="font-display font-extrabold text-lg sm:text-lg tracking-tight">
                {PERSONAL_INFO.fullName}
              </span>
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-6 xl:gap-7"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="text-lg font-medium text-[#FFFAF5] hover:text-[#FFFFFF] transition-colors py-1"
                >
                  {item.label}
                </a>
              ))}

            </nav>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-[#FFFAF5] text-[#0E0E0E] shadow-sm hover:bg-[#FFFFFF] transition-colors"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>

          {/* Oversized background ARCHIT (top-left) & VERMA (bottom-right) behind portrait */}
          <div
            aria-hidden="true"
            className="hero-wordmark pointer-events-none select-none absolute left-4 sm:left-8 lg:left-8 top-[12%] sm:top-[15%] lg:top-[16%] z-10 flex flex-col items-start"
          >
            <span className="hidden sm:block font-mono text-[1.1vw] text-[#FFFAF5]/75 mb-1">
              &lt;ARV&gt;
            </span>
            <span
              ref={firstWordRef}
              className="inline-block font-display font-bold uppercase text-[#FFFFFF] leading-[0.82] tracking-[-0.045em] text-[18vw] sm:text-[14.5vw] lg:text-[12.8vw] xl:text-[14.2vw] whitespace-nowrap will-change-transform"
            >
              {PERSONAL_INFO.displayHeroWord}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="hero-wordmark pointer-events-none select-none absolute right-4 sm:right-8 lg:right-7 bottom-[21%] sm:bottom-[18%] lg:bottom-[20%] z-10 flex flex-col items-end"
          >
            <span
              ref={lastWordRef}
              className="inline-block font-display font-bold uppercase text-[#FFFFFF] leading-[0.82] tracking-[-0.045em] text-[16.5vw] sm:text-[14.5vw] lg:text-[11.8vw] xl:text-[13.4vw] whitespace-nowrap will-change-transform"
            >
              {PERSONAL_INFO.displayHeroLastName}
            </span>
            <span className="hidden sm:block font-mono text-[1.1vw] text-[#FFFAF5]/75 mt-2">
              &lt;/ARV&gt;
            </span>
          </div>

          {/* Larger Portrait Overlapping Both Wordmarks */}
          <div className="hero-portrait pointer-events-none select-none absolute inset-x-0 bottom-0 z-20 flex justify-center h-[84%] sm:h-[90%] lg:h-[95%] xl:h-[96%]">
            <picture className="h-full flex items-end justify-center">
              <img
                src="/images/Confident Three-Quarter Hoodie Portrait.png"
                alt="Portrait of Archit Verma, Full Stack Developer"
                width="1154"
                height="1363"
                fetchPriority="high"
                decoding="sync"
                className="h-full w-auto max-w-none object-contain object-bottom"
              />
            </picture>
          </div>

          {/* Bottom-left role label + CTAs + scroll indicator */}
          <div className="relative z-30 mt-auto px-5 pb-5 mb-8 sm:px-8 sm:pb-8 lg:px-10 lg:pb-9 max-w-md">
            <p className="hero-left-stagger font-mono text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[#FFFAF5] mb-3.5 flex items-center gap-2.5">
              <span
                className="inline-block w-5 h-px bg-[#FFFAF5]/85"
                aria-hidden="true"
              />
              {PERSONAL_INFO.role}
            </p>

            <div className="hero-left-stagger flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href="#work"
                onClick={(e) => handleLinkClick(e, '#work')}
                className="group inline-flex items-center gap-7 rounded-full bg-[#FFFAF5] text-[#0E0E0E] pl-5 pr-1.5 py-2 text-sm font-semibold shadow-sm hover:bg-[#FFFFFF] transition-colors "
              >
                <span className=''>View My Work</span>
                <span className="w-8 h-8 rounded-full bg-[#E98A33] text-[#ffffff] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </a>

              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="editorial-underline text-sm font-semibold text-[#FFFFFF] py-2 px-1"
              >
                Get In Touch
              </a>
            </div>

            
          </div>
        </div>

        {/* RIGHT SIDE (~31%): Warm cream editorial information panel */}

      </div>

      {/* Accessible Mobile Navigation Dialog */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          setMenuOpen(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setMenuOpen(false);
        }}
        aria-label="Mobile navigation"
        className="m-0 ml-auto h-full max-h-none w-full max-w-xs bg-[var(--color-cream)] text-[#0E0E0E] p-6 backdrop:bg-[#0E0E0E]/60 border-l border-[#382D2A]/15"
      >
        <div className="flex items-center justify-between pb-5 border-b border-[#382D2A]/15">
          <span className="font-display font-bold text-base tracking-tight">
            {PERSONAL_INFO.fullName}
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-[#F5EDE6] text-[#0E0E0E] hover:bg-[#E98A33]/25 transition-colors"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile links" className="mt-6 flex flex-col gap-2">
          {[
            ...NAV_LINKS,
            { label: 'Technical Skills', href: '#skills' },
            { label: 'Education', href: '#education' },
            { label: 'Beyond Code', href: '#beyond-code' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="py-3 px-3 rounded-lg font-display text-lg font-medium text-[#0E0E0E] hover:bg-[#F5EDE6] transition-colors flex items-center justify-between"
            >
              <span>{item.label}</span>
              <ArrowRight size={16} className="text-[#92592D]" aria-hidden="true" />
            </a>
          ))}
        </nav>

        <div className="mt-8 pt-6 border-t border-[#382D2A]/15">
          <a
            href={PERSONAL_INFO.resumePdfUrl}
            download={PERSONAL_INFO.resumeFileName}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0E0E0E] text-[#FFFFFF] px-5 py-3 text-sm font-medium hover:bg-[#382D2A] transition-colors"
          >
            <FileDown size={16} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>
      </dialog>
    </header>
  );
}
