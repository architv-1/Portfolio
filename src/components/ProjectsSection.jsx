import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Database,
  Github,
  Layers,
  Lock,
  MessageSquare,
  MousePointer2,
  Radio,
  Sparkles,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function ChatArchitectureVisual() {
  return (
    <div className="relative w-full min-h-[280px] sm:aspect-[16/10] bg-[#0E0E0E] text-[#FFFAF5] p-5 sm:p-7 flex flex-col justify-between overflow-hidden rounded-xl border border-[#382D2A]/20">
      <div className="flex items-center justify-between gap-4 border-b border-[#FFFAF5]/12 pb-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block w-2.5 h-2.5 rounded-full bg-[#E98A33]"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#FFFAF5]/85">
            MERN + Socket.IO Architecture
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#E98A33]">
          WS · REST · JWT
        </span>
      </div>

      {/* Clean architectural pipeline */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto py-3">
        <div className="border border-[#FFFAF5]/15 bg-[#FFFAF5]/[0.03] p-3.5 rounded-lg">
          <div className="flex items-center gap-2 text-[#E98A33] mb-1.5">
            <MessageSquare size={15} aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-wider">
              Client UI
            </span>
          </div>
          <p className="font-display font-semibold text-sm text-[#FFFFFF]">
            React + Vite + Zustand
          </p>
          <p className="mt-1 text-xs text-[#FFFAF5]/70 leading-relaxed">
            Real-time chat threads, online/offline presence, and multi-theme UI.
          </p>
        </div>

        <div className="border border-[#E98A33]/45 bg-[#E98A33]/10 p-3.5 rounded-lg">
          <div className="flex items-center gap-2 text-[#E98A33] mb-1.5">
            <Radio size={15} aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-wider">
              Event Bridge
            </span>
          </div>
          <p className="font-display font-semibold text-sm text-[#FFFFFF]">
            Node.js + Socket.IO
          </p>
          <p className="mt-1 text-xs text-[#FFFAF5]/80 leading-relaxed">
            User-to-socket mapping emits instant payloads without page reloads.
          </p>
        </div>

        <div className="border border-[#FFFAF5]/15 bg-[#FFFAF5]/[0.03] p-3.5 rounded-lg">
          <div className="flex items-center gap-2 text-[#E98A33] mb-1.5">
            <Database size={15} aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-wider">
              Data &amp; Auth
            </span>
          </div>
          <p className="font-display font-semibold text-sm text-[#FFFFFF]">
            MongoDB + Cloudinary
          </p>
          <p className="mt-1 text-xs text-[#FFFAF5]/70 leading-relaxed">
            JWT protected routes, bcrypt hashing, and Cloudinary media storage.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#FFFAF5]/12 font-mono text-[11px] text-[#FFFAF5]/70">
        <span className="inline-flex items-center gap-1.5">
          <Lock size={12} className="text-[#E98A33]" aria-hidden="true" />
          Protected Middleware &amp; Token Verification
        </span>
        <span>github.com/architv-1/ChatApp</span>
      </div>
    </div>
  );
}

function GtaParallaxVisual() {
  return (
    <div className="relative w-full min-h-[280px] sm:aspect-[16/10] bg-[#0E0E0E] text-[#FFFAF5] p-5 sm:p-7 flex flex-col justify-between overflow-hidden rounded-xl border border-[#382D2A]/20">
      <div className="flex items-center justify-between gap-4 border-b border-[#FFFAF5]/12 pb-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block w-2.5 h-2.5 rounded-full bg-[#E98A33]"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#FFFAF5]/85">
            GSAP Multi-Layer Parallax
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#E98A33]">
          REACT · GSAP · TAILWIND
        </span>
      </div>

      {/* Layered parallax stage preview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto py-3">
        <div className="border border-[#FFFAF5]/15 bg-[#FFFAF5]/[0.03] p-3.5 rounded-lg">
          <div className="flex items-center gap-2 text-[#E98A33] mb-1.5">
            <Sparkles size={15} aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-wider">
              Sky Layer
            </span>
          </div>
          <p className="font-display font-semibold text-sm text-[#FFFFFF]">
            1.0x Cursor Drift
          </p>
          <p className="mt-1 text-xs text-[#FFFAF5]/70 leading-relaxed">
            Atmospheric backdrop translating smoothly with normalized mouse X.
          </p>
        </div>

        <div className="border border-[#E98A33]/45 bg-[#E98A33]/10 p-3.5 rounded-lg">
          <div className="flex items-center gap-2 text-[#E98A33] mb-1.5">
            <Layers size={15} aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-wider">
              City / BG
            </span>
          </div>
          <p className="font-display font-semibold text-sm text-[#FFFFFF]">
            1.7x Depth Speed
          </p>
          <p className="mt-1 text-xs text-[#FFFAF5]/80 leading-relaxed">
            Accelerated mid-ground parallax creating strong 3D spatial depth.
          </p>
        </div>

        <div className="border border-[#FFFAF5]/15 bg-[#FFFAF5]/[0.03] p-3.5 rounded-lg">
          <div className="flex items-center gap-2 text-[#E98A33] mb-1.5">
            <MousePointer2 size={15} aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-wider">
              Hero Title
            </span>
          </div>
          <p className="font-display font-semibold text-sm text-[#FFFFFF]">
            0.4% Title Shift
          </p>
          <p className="mt-1 text-xs text-[#FFFAF5]/70 leading-relaxed">
            Oversized display typography anchored subtly in the foreground.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#FFFAF5]/12 font-mono text-[11px] text-[#FFFAF5]/70">
        <span>pointer: fine · GSAP matchMedia</span>
        <span>github.com/architv-1</span>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [kavroView, setKavroView] = useState('landing');
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const cards = gsap.utils.toArray('.project-stack-card');
        if (cards.length < 2) return;

        // Card 1 starts visible; cards 2..N wait just below the clipped box
        gsap.set(cards[0], { yPercent: 0, scale: 1, opacity: 1 });
        gsap.set(cards.slice(1), { yPercent: 100, scale: 1, opacity: 1 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: trackEl,
            start: 'top top+=40',
            end: 'bottom bottom-=40',
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        });

        cards.forEach((card, idx) => {
          if (idx === cards.length - 1) return;
          const nextCard = cards[idx + 1];

          tl.to(
            card,
            {
              scale: 0.92,
              opacity: 0,
              duration: 1,
              ease: 'none',
            },
            idx
          ).to(
            nextCard,
            {
              yPercent: 0,
              duration: 1,
              ease: 'none',
            },
            idx
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="bg-[var(--color-beige)] text-[#0E0E0E] py-20 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-14"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-[#382D2A]/15 reveal-block">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#92592D] mb-3">
              02 / Selected Projects
            </p>
            <h2
              id="work-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0E0E0E]"
            >
              Built &amp; Shipped Work
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#382D2A]">
            Full-stack products engineered end-to-end—covering interactive
            canvases, real-time messaging, AI workflows, and authentication.
          </p>
        </div>

        {/* Native Sticky Scroll Track (md+) / Vertical Stack (mobile) */}
        <div ref={trackRef} className="relative md:h-[2100px] lg:h-[2250px]">
          <div className="relative space-y-8 md:space-y-0 md:sticky md:top-10 md:h-[580px] lg:h-[600px] md:overflow-hidden md:rounded-2xl">
            {PROJECTS.map((project, idx) => {
              const isKavro = project.id === 'kavro';
              const activeSrc =
                isKavro && kavroView === 'canvas'
                  ? project.secondaryImage
                  : project.image;
              const activeAlt =
                isKavro && kavroView === 'canvas'
                  ? project.secondaryImageAlt
                  : project.imageAlt;

              return (
                <article
                  key={project.id}
                  style={{ zIndex: idx + 1 }}
                  className="project-stack-card md:absolute md:inset-0 md:h-full origin-center bg-[var(--color-cream)] rounded-2xl border border-[#382D2A]/18 p-5 sm:p-7 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center will-change-transform"
                >
                  {/* Media Showcase */}
                  <div className="lg:col-span-7">
                    {project.architecturePreview ? (
                      <div className="group overflow-hidden rounded-xl border border-[#382D2A]/15">
                        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                          <ChatArchitectureVisual />
                        </div>
                      </div>
                    ) : project.gtaPreview ? (
                      <div className="group overflow-hidden rounded-xl border border-[#382D2A]/15">
                        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                          <GtaParallaxVisual />
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        <div className="group relative overflow-hidden rounded-xl bg-[#F5EDE6] border border-[#382D2A]/15">
                          <img
                            src={activeSrc}
                            alt={activeAlt}
                            loading="lazy"
                            decoding="async"
                            className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          />
                        </div>

                          {isKavro ? (
                            <div
                              className="flex flex-wrap items-center justify-between gap-3 pt-0.5"
                              role="group"
                              aria-label="Kavro screenshot view switcher"
                            >
                              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#382D2A]">
                                Preview Mode:
                              </span>
                              <div className="inline-flex border border-[#382D2A]/20 bg-[#F5EDE6] rounded-lg overflow-hidden">
                                <button
                                  type="button"
                                  onClick={() => setKavroView('landing')}
                                  aria-pressed={kavroView === 'landing'}
                                  className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${kavroView === 'landing'
                                    ? 'bg-[#0E0E0E] text-[#FFFFFF]'
                                    : 'text-[#382D2A] hover:bg-[#FFFAF5]'
                                    }`}
                                >
                                  App Interface
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setKavroView('canvas')}
                                  aria-pressed={kavroView === 'canvas'}
                                  className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${kavroView === 'canvas'
                                    ? 'bg-[#0E0E0E] text-[#FFFFFF]'
                                    : 'text-[#382D2A] hover:bg-[#FFFAF5]'
                                    }`}
                                >
                                  AI Canvas Output
                                </button>
                              </div>
                            </div>
                          ) : null}
                        </div>
                    )}
                  </div>
                  {/* Editorial Details */}
                  <div className="lg:col-span-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#92592D] font-semibold">
                          Project {project.index}
                        </span>
                        <span className="font-mono text-xs text-[#382D2A]">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0E0E0E]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#92592D]">
                        {project.subtitle}
                      </p>

                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#382D2A]">
                        {project.description}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-l-2 border-[#E98A33] pl-4 text-xs sm:text-sm text-[#382D2A]">
                        {project.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>

                      {/* Technology labels */}
                      <ul
                        aria-label={`${project.title} technologies`}
                        className="mt-4 flex flex-wrap gap-1.5"
                      >
                        {project.tech.map((tag) => (
                          <li
                            key={tag}
                            className="font-mono text-[11px] tracking-wide px-2.5 py-0.5 bg-[#F5EDE6] text-[#0E0E0E] border border-[#382D2A]/15"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Links */}
                    <div className="mt-5 pt-4 border-t border-[#382D2A]/15 flex flex-wrap items-center gap-5">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 rounded-full bg-[#0E0E0E] text-[#FFFFFF] px-5 py-2 text-sm font-medium hover:bg-[#382D2A] transition-colors"
                        >
                          <span>Live Application</span>
                          <ArrowUpRight
                            size={15}
                            className="text-[#E98A33] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}

                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group editorial-underline text-sm font-semibold text-[#0E0E0E] hover:text-[#92592D] transition-colors py-1"
                        >
                          <Github size={15} aria-hidden="true" />
                          <span>{project.repoLabel}</span>
                          <ArrowUpRight
                            size={15}
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
