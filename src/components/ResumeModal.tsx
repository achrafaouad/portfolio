import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  LANGUAGES,
  PROFILE,
  SKILL_GROUPS,
  UI_COPY,
} from '../data/portfolioData';
import type { Language } from '../types/portfolio';

interface ResumeModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

export function ResumeModal({ open, lang, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-3 backdrop-blur-[2px] sm:p-6 print:static print:inset-auto print:block print:bg-white print:p-0 print:backdrop-blur-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl dark:border-white/[0.1] dark:bg-[#101212] dark:text-zinc-100 print:max-h-none print:max-w-none print:overflow-visible print:rounded-none print:border-0 print:bg-white print:text-zinc-900 print:shadow-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#101212]/95">
              <h2 id="resume-modal-title" className="font-display text-sm font-semibold sm:text-base">
                {UI_COPY.resumeModal.title[lang]}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  <Printer className="h-3.5 w-3.5" />
                  {UI_COPY.resumeModal.print[lang]}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={UI_COPY.projects.close[lang]}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 hover:text-zinc-950 dark:border-white/[0.1] dark:text-zinc-400 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Structured Printable CV */}
            <div className="space-y-7 p-6 sm:p-10">
              <div className="flex flex-col-reverse items-start justify-between gap-5 border-b border-zinc-200 pb-6 sm:flex-row sm:items-center dark:border-white/[0.1]">
                <div className="flex-1">
                  <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    {PROFILE.name}
                  </h1>
                  <p className="mt-1 text-sm font-medium text-emerald-700 dark:text-[#1ee0a8]">
                    {PROFILE.role[lang]}
                  </p>
                  <p className="mt-2.5 text-xs text-zinc-600 dark:text-zinc-400">
                    {PROFILE.email} · {PROFILE.phoneDisplay} · linkedin.com/in/achrafaouad7 ·{' '}
                    {PROFILE.location[lang]}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-700 sm:text-sm dark:text-zinc-300">
                    {PROFILE.bio[lang]}
                  </p>
                </div>

                <div className="h-32 w-24 shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 sm:h-36 sm:w-28 dark:border-white/[0.1]">
                  <img
                    src={PROFILE.avatarPath}
                    alt={PROFILE.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Experience */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {UI_COPY.experience.title[lang]}
                </h3>
                <div className="mt-4 space-y-5">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id} className="space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-sm font-semibold">
                          {exp.company} —{' '}
                          <span className="text-zinc-600 dark:text-zinc-300">{exp.role[lang]}</span>
                        </h4>
                        <span className="font-mono text-xs text-zinc-500">{exp.period[lang]}</span>
                      </div>
                      <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {exp.achievements.map((item) => (
                          <li key={item.lead.en}>
                            <strong className="font-semibold text-zinc-950 dark:text-zinc-100">
                              {item.lead[lang]}:
                            </strong>{' '}
                            {item.detail[lang]}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education, Certifications & Skills */}
              <div className="grid gap-6 border-t border-zinc-200 pt-6 md:grid-cols-2 dark:border-white/[0.1]">
                <div className="space-y-5">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {UI_COPY.credentials.educationTitle[lang]}
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-xs">
                      {EDUCATION.map((edu) => (
                        <li key={edu.id}>
                          <p className="font-semibold text-zinc-950 dark:text-zinc-100">
                            {edu.degree[lang]}
                          </p>
                          <p className="text-zinc-600 dark:text-zinc-400">
                            {edu.institution[lang]} ·{' '}
                            <span className="font-mono">{edu.date[lang]}</span>
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {UI_COPY.credentials.certificationsTitle[lang]}
                    </h3>
                    <ul className="mt-3 space-y-1.5 text-xs">
                      {CERTIFICATIONS.map((cert) => (
                        <li key={cert.id}>
                          <span className="font-semibold">{cert.title}</span>{' '}
                          <span className="text-zinc-500">({cert.issuer})</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {UI_COPY.skills.title[lang]}
                  </h3>
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.id} className="text-xs">
                      <p className="font-semibold text-zinc-950 dark:text-zinc-100">
                        {group.title[lang]}
                      </p>
                      <p className="text-zinc-600 dark:text-zinc-400">{group.items.join(' · ')}</p>
                    </div>
                  ))}

                  <div className="pt-2 text-xs">
                    <p className="font-semibold text-zinc-950 dark:text-zinc-100">
                      {UI_COPY.credentials.languagesTitle[lang]}
                    </p>
                    <p className="text-zinc-600 dark:text-zinc-400">
                      {LANGUAGES.map((l) => `${l.name[lang]} (${l.level[lang]})`).join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
