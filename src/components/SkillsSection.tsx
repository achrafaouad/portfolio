import { motion } from 'framer-motion';
import { ENGINEERING_PRACTICES, SKILL_GROUPS, UI_COPY } from '../data/portfolioData';
import type { Language } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { getTechBrand } from './TechLogo';

interface SkillsSectionProps {
  lang: Language;
}

export function SkillsSection({ lang }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="border-t border-zinc-200/80 py-20 sm:py-24 lg:py-28 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          title={UI_COPY.skills.title[lang]}
          subtitle={UI_COPY.skills.subtitle[lang]}
        />

        {/* Hairline 2x2 Architectural Stack Matrix with Official Animated Tech Logos */}
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-zinc-200/90 bg-zinc-200/90 sm:grid-cols-2 dark:border-white/[0.08] dark:bg-white/[0.08]">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white p-6 sm:p-8 dark:bg-[#121414]"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-base font-semibold text-zinc-950 sm:text-lg dark:text-white">
                  {group.title[lang]}
                </h3>
                <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                  {group.index}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {group.description[lang]}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => {
                  const brand = getTechBrand(skill);
                  const Icon = brand.icon;
                  return (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2, scale: 1.04 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                      className="group inline-flex cursor-default items-center gap-2 rounded-lg border border-zinc-200/80 bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-700 transition-colors hover:border-emerald-600/40 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-[#1ee0a8]/40 dark:hover:text-white"
                    >
                      <Icon
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 ${
                          brand.spinOnHover ? 'group-hover:rotate-180' : 'group-hover:scale-115'
                        }`}
                        style={{ color: brand.color }}
                      />
                      <span>{skill}</span>
                    </motion.span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Clean 4-Column Engineering Practices Row */}
        <div className="mt-14 border-t border-zinc-200/90 pt-10 dark:border-white/[0.08]">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {UI_COPY.skills.practicesTitle[lang]}
          </h3>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {ENGINEERING_PRACTICES.map((practice, idx) => (
              <motion.div
                key={practice.title.en}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <h4 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                  {practice.title[lang]}
                </h4>
                <p className="mt-2 text-sm leading-[1.65] text-zinc-600 dark:text-zinc-400">
                  {practice.description[lang]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
