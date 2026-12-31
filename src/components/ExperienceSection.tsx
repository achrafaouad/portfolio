import { motion } from 'framer-motion';
import { EXPERIENCES, UI_COPY } from '../data/portfolioData';
import type { Language } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface ExperienceSectionProps {
  lang: Language;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="border-t border-zinc-200/80 bg-zinc-50/70 py-20 sm:py-24 lg:py-28 dark:border-white/[0.07] dark:bg-[#0e1010]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          title={UI_COPY.experience.title[lang]}
          subtitle={UI_COPY.experience.subtitle[lang]}
        />

        <div className="mt-12 divide-y divide-zinc-200/90 border-t border-zinc-200/90 dark:divide-white/[0.08] dark:border-white/[0.08]">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-6 py-10 first:pt-10 last:pb-0 lg:grid-cols-12 lg:gap-12"
            >
              {/* Left Column: Period, Company, Location */}
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {exp.period[lang]}
                </p>
                <div className="mt-2 flex items-center gap-2.5">
                  <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-zinc-950 dark:text-white">
                    {exp.company}
                  </h3>
                  {exp.current && (
                    <span className="rounded-md bg-emerald-500/12 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-[#1ee0a8]/12 dark:text-[#1ee0a8]">
                      {lang === 'fr' ? 'Actuel' : 'Current'}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {exp.location[lang]}
                </p>
              </div>

              {/* Right Column: Role, Achievements, Stack */}
              <div className="lg:col-span-8">
                <h4 className="font-display text-base font-semibold text-zinc-900 sm:text-lg dark:text-zinc-100">
                  {exp.role[lang]}
                </h4>
                <p className="mt-2 text-sm leading-[1.7] text-zinc-600 dark:text-zinc-400">
                  {exp.summary[lang]}
                </p>

                <ul className="mt-5 space-y-3">
                  {exp.achievements.map((item) => (
                    <li
                      key={item.lead.en}
                      className="flex items-start gap-3 text-sm leading-[1.65] text-zinc-700 dark:text-zinc-300"
                    >
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                      <span>
                        <strong className="font-semibold text-zinc-950 dark:text-zinc-100">
                          {item.lead[lang]}:
                        </strong>{' '}
                        {item.detail[lang]}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200/80 bg-white px-2.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
