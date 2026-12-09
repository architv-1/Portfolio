import { Github, Linkedin } from 'lucide-react';
import { ABOUT_FACTS, PERSONAL_INFO } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[var(--color-cream)] text-[#0E0E0E] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-14 border-b border-[#382D2A]/12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left sticky editorial index */}
          <div className="lg:col-span-4 reveal-block">
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#92592D] mb-3">
              01 / About
            </p>
            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#0E0E0E]"
            >
              Engineering clarity from UI to database.
            </h2>
          </div>

          {/* Right narrative + structured facts */}
          <div className="lg:col-span-8 space-y-8 reveal-block">
            <p className="font-display text-xl sm:text-2xl lg:text-[1.65rem] leading-[1.42] tracking-[-0.015em] text-[#0E0E0E] font-medium">
              I&apos;m a Computer Science undergraduate with hands-on experience
              building full-stack web applications across the MERN stack,
              Next.js, PostgreSQL, and real-time WebSocket architectures.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[15px] leading-relaxed text-[#382D2A]">
              <p>
                Having completed a Frontend Development internship at{' '}
                <strong className="font-semibold text-[#0E0E0E]">
                  TechZypher IT Solutions Pvt. Ltd.
                </strong>
                , I focus on writing clean, responsive interfaces backed by
                dependable RESTful APIs, stateless authentication, and
                persistent data models.
              </p>
              <p>
                From AI-driven diagramming canvases in{' '}
                <strong className="font-semibold text-[#0E0E0E]">Kavro</strong>{' '}
                to real-time messaging with{' '}
                <strong className="font-semibold text-[#0E0E0E]">
                  Socket.IO
                </strong>{' '}
                and WebRTC interview telemetry, I enjoy turning complex ideas
                into fast, usable software.
              </p>
            </div>

            {/* Swiss hairline facts grid */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-6 border-t border-[#382D2A]/15">
              {ABOUT_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="pb-4 border-b border-[#382D2A]/10"
                >
                  <dt className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#92592D] mb-1">
                    {fact.label}
                  </dt>
                  <dd className="text-sm sm:text-[15px] font-medium text-[#0E0E0E]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub (@architv-1)"
                title="GitHub (@architv-1)"
                className="w-12 h-12 rounded-full border border-[#382D2A]/20 bg-[#F5EDE6] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#FFFFFF] transition-colors inline-flex items-center justify-center"
              >
                <Github size={22} aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn Profile"
                className="w-12 h-12 rounded-full border border-[#382D2A]/20 bg-[#F5EDE6] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#FFFFFF] transition-colors inline-flex items-center justify-center"
              >
                <Linkedin size={22} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
