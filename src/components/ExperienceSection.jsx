import { Briefcase } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-[var(--color-cream)] text-[#0E0E0E] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-14 border-b border-[#382D2A]/12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Header column */}
          <div className="lg:col-span-4 reveal-block">
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#92592D] mb-3">
              03 / Experience
            </p>
            <h2
              id="experience-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#0E0E0E]"
            >
              Industry Experience
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#382D2A] max-w-sm">
              Hands-on production engineering building reusable React
              components, integrating REST APIs, and shipping team deliverables.
            </p>
          </div>

          {/* Experience timeline entries */}
          <div className="lg:col-span-8 space-y-10 reveal-block">
            {EXPERIENCE.map((item) => (
              <article
                key={item.company}
                className="border-t border-[#382D2A]/15 pt-8 pb-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-[#92592D] mb-2">
                      <Briefcase size={14} aria-hidden="true" />
                      <span>{item.mode}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0E0E0E]">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[#382D2A]">
                      {item.company}
                    </p>
                  </div>

                  <p className="font-mono text-xs sm:text-sm tracking-wide text-[#382D2A] sm:text-right shrink-0">
                    {item.period}
                  </p>
                </div>

                <p className="mt-5 text-[15px] leading-relaxed text-[#382D2A]">
                  {item.summary}
                </p>

                <ul className="mt-6 space-y-3.5">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3.5 text-[15px] leading-relaxed text-[#382D2A]"
                    >
                      <span
                        className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-[#E98A33] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <ul
                  aria-label="Technologies used during internship"
                  className="mt-7 flex flex-wrap gap-2"
                >
                  {item.stack.map((tech) => (
                    <li
                      key={tech}
                      className="font-mono text-[11px] tracking-wide px-3 py-1 bg-[#F5EDE6] border border-[#382D2A]/15 text-[#0E0E0E]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
