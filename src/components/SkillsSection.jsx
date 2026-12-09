import { SKILL_GROUPS } from '../data/portfolioData';

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-[var(--color-beige)]  text-[#0E0E0E] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-14 border-b border-[#382D2A]/12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#382D2A]/15 reveal-block">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#92592D] mb-3">
              04 / Technical Skills
            </p>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0E0E0E]"
            >
              Tools &amp; Stack
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#382D2A]">
            Core languages, frameworks, data layers, authentication primitives,
            and AI APIs used across production and independent builds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#382D2A]/12 border-b border-[#382D2A]/12 reveal-block">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="bg-[var(--color-cream)] py-7 px-5 sm:px-6 lg:px-7"
            >
              <h3 className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#92592D] font-semibold mb-4">
                {group.category}
              </h3>

              <ul className="space-y-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="text-[15px] font-medium text-[#0E0E0E] flex items-center gap-2.5"
                  >
                    <span
                      className="inline-block w-1.5 h-1.5 bg-[#E98A33] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
