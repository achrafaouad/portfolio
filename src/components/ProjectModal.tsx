import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { UI_COPY } from '../data/portfolioData';
import type { Language, ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
}

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-zinc-950/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-zinc-200 bg-white shadow-2xl dark:border-white/[0.1] dark:bg-[#101212]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Drawer Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-zinc-200/80 bg-white/95 px-6 py-5 backdrop-blur-md sm:px-8 dark:border-white/[0.08] dark:bg-[#101212]/95">
              <div>
                <p className="text-xs font-medium text-emerald-700 dark:text-[#1ee0a8]">
                  {project.domain[lang]}
                </p>
                <p className="mt-1 font-mono text-xs text-zinc-500">
                  {project.organization} · {project.period[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={UI_COPY.projects.close[lang]}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.1] dark:text-zinc-400 dark:hover:border-white/25 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content */}
            <div className="space-y-8 px-6 py-7 sm:px-8">
              <div>
                <h3
                  id="project-drawer-title"
                  className="font-display text-2xl font-bold tracking-[-0.02em] text-zinc-950 dark:text-white"
                >
                  {project.title[lang]}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-zinc-600 dark:text-zinc-300">
                  {project.summary[lang]}
                </p>
              </div>

              <div className="border-t border-zinc-200/80 pt-6 dark:border-white/[0.08]">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {UI_COPY.projects.drawerChallenge[lang]}
                </h4>
                <p className="mt-2 text-sm leading-[1.7] text-zinc-700 dark:text-zinc-300">
                  {project.challenge[lang]}
                </p>
              </div>

              <div className="border-t border-zinc-200/80 pt-6 dark:border-white/[0.08]">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {UI_COPY.projects.drawerContribution[lang]}
                </h4>
                <ul className="mt-3 space-y-3">
                  {project.highlights[lang].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-[1.65] text-zinc-700 dark:text-zinc-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-[#1ee0a8]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {UI_COPY.projects.drawerOutcome[lang]}
                </h4>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-zinc-900 dark:text-zinc-100">
                  {project.outcome[lang]}
                </p>
              </div>

              <div className="border-t border-zinc-200/80 pt-6 dark:border-white/[0.08]">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {UI_COPY.projects.drawerStack[lang]}
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
