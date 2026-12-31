import { motion } from 'framer-motion';
import { CERTIFICATIONS, EDUCATION, LANGUAGES, UI_COPY } from '../data/portfolioData';
import type { Language } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface CredentialsSectionProps {
  lang: Language;
}

export function CredentialsSection({ lang }: CredentialsSectionProps) {
  return (
    <section
      id="credentials"
      className="border-t border-zinc-200/80 bg-zinc-50/70 py-20 sm:py-24 lg:py-28 dark:border-white/[0.07] dark:bg-[#0e1010]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeader title={UI_COPY.credentials.title[lang]} />

        {/* Certifications */}
        <div className="mt-12">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {UI_COPY.credentials.certificationsTitle[lang]}
          </h3>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col justify-between rounded-xl border bg-white p-6 dark:bg-[#121414] ${
                  cert.featured
                    ? 'border-emerald-600/40 dark:border-[#1ee0a8]/40'
                    : 'border-zinc-200/90 dark:border-white/[0.08]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-medium ${
                        cert.featured
                          ? 'text-emerald-700 dark:text-[#1ee0a8]'
                          : 'text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      {cert.credentialType[lang]}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      {cert.issuer}
                    </span>
                  </div>

                  <h4 className="mt-3 font-display text-base font-semibold leading-snug text-zinc-950 dark:text-white">
                    {cert.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {cert.description[lang]}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education & Languages Two-Column Editorial Split */}
        <div className="mt-14 grid gap-12 border-t border-zinc-200/90 pt-12 lg:grid-cols-12 dark:border-white/[0.08]">
          {/* Education */}
          <div className="lg:col-span-8">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {UI_COPY.credentials.educationTitle[lang]}
            </h3>

            <div className="mt-5 divide-y divide-zinc-200/90 dark:divide-white/[0.08]">
              {EDUCATION.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-1.5 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <h4 className="font-display text-[15px] font-semibold text-zinc-950 dark:text-white">
                      {item.degree[lang]}
                    </h4>
                    <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                      {item.institution[lang]}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {item.date[lang]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Languages (Clean, Honest — No Fake Percentage Bars) */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {UI_COPY.credentials.languagesTitle[lang]}
            </h3>

            <dl className="mt-5 divide-y divide-zinc-200/90 dark:divide-white/[0.08]">
              {LANGUAGES.map((item) => (
                <div
                  key={item.name.en}
                  className="flex items-baseline justify-between gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <dt className="font-display text-[15px] font-semibold text-zinc-950 dark:text-white">
                    {item.name[lang]}
                  </dt>
                  <dd className="text-right text-sm text-zinc-600 dark:text-zinc-400">
                    {item.level[lang]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
