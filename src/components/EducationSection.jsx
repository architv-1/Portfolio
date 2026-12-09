import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="bg-[var(--color-cream)] text-[#0E0E0E] pt-20 sm:pt-28 lg:pt-32 pb-10 sm:pb-14 lg:pb-16 px-5 sm:px-8 lg:px-14"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Education column */}
          <div className="lg:col-span-6 reveal-block">
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#92592D] mb-3">
              05 / Education
            </p>
            <h2
              id="education-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0E0E0E] mb-8"
            >
              Academic Foundation
            </h2>

            <div className="border-t border-[#382D2A]/20 pt-7">
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-[#92592D] mb-2">
                <GraduationCap size={16} aria-hidden="true" />
                <span>{EDUCATION.period}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold tracking-[-0.02em] text-[#0E0E0E]">
                {EDUCATION.institution}
              </h3>

              <p className="mt-2 text-base font-medium text-[#382D2A]">
                {EDUCATION.degree}
              </p>

              <p className="mt-4 inline-block font-mono text-xs uppercase tracking-wider px-3 py-1.5 bg-[#FFFAF5] text-[#0E0E0E] border border-[#382D2A]/15">
                {EDUCATION.graduation}
              </p>
            </div>
          </div>

          {/* Certifications column */}
          <div className="lg:col-span-6 reveal-block">
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#92592D] mb-3">
              Credentials
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0E0E0E] mb-8">
              Certifications
            </h3>

            <ul className="divide-y divide-[#382D2A]/15 border-t border-b border-[#382D2A]/20">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.title}
                  className="py-6 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="font-display text-lg sm:text-xl font-semibold text-[#0E0E0E] leading-snug">
                      {cert.title}
                    </p>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-[#92592D]">
                      {cert.issuer}
                    </p>
                  </div>
                  <Award
                    size={20}
                    className="text-[#92592D] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
