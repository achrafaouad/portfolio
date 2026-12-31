import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, UI_COPY } from '../data/portfolioData';
import type { Language, ProjectCategory, ProjectItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface ProjectsSectionProps {
  lang: Language;
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['all', 'gis', 'fullstack', 'ai', 'platform'];

export function ProjectsSection({ lang, onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="border-t border-zinc-200/80 py-20 sm:py-24 lg:py-28 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            title={UI_COPY.projects.title[lang]}
            subtitle={UI_COPY.projects.subtitle[lang]}
          />

          {/* Minimalist Underline Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-zinc-200/90 dark:border-white/[0.08]"
            role="tablist"
            aria-label="Project categories"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              const count =
                category === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.categories.includes(category)).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-2.5 text-[13px] font-medium transition-colors ${
                    active
                      ? 'text-zinc-950 dark:text-white'
                      : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  <span>{UI_COPY.projects.filters[category][lang]}</span>
                  <span className="ml-1.5 font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                    {count}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="projectFilterUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-emerald-600 dark:bg-[#1ee0a8]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-Column Editorial Project Grid */}
        <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.32,
                  delay: Math.min(idx * 0.04, 0.16),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                className="group flex cursor-pointer flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-600/40 hover:shadow-md hover:shadow-zinc-950/[0.04] focus:outline-none focus:ring-2 focus:ring-[#1ee0a8]/40 dark:border-white/[0.08] dark:bg-[#121414] dark:hover:border-[#1ee0a8]/40 dark:hover:bg-[#151818]"
              >
                <div>
                  {/* Metadata Header */}
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium text-emerald-700 dark:text-[#1ee0a8]">
                      {project.domain[lang]}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
                      {project.organization} · {project.period[lang]}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-[-0.015em] text-zinc-950 transition-colors group-hover:text-emerald-700 sm:text-[19px] dark:text-white dark:group-hover:text-[#1ee0a8]">
                    {project.title[lang]}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.65] text-zinc-600 dark:text-zinc-400">
                    {project.summary[lang]}
                  </p>
                </div>

                {/* Footer Stack & Action */}
                <div className="mt-6 flex items-end justify-between gap-4 border-t border-zinc-100 pt-4 dark:border-white/[0.06]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:bg-white/[0.05] dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-zinc-900 transition-colors group-hover:text-emerald-700 dark:text-zinc-200 dark:group-hover:text-[#1ee0a8]">
                    {UI_COPY.projects.readCaseStudy[lang]}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
