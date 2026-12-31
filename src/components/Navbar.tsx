import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/portfolioData';
import type { Language, Theme } from '../types/portfolio';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  activeSection: string;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { id: 'about', key: 'about' as const },
  { id: 'projects', key: 'projects' as const },
  { id: 'experience', key: 'experience' as const },
  { id: 'skills', key: 'skills' as const },
  { id: 'credentials', key: 'credentials' as const },
  { id: 'contact', key: 'contact' as const },
];

export function Navbar({
  lang,
  setLang,
  theme,
  toggleTheme,
  activeSection,
  onOpenResume,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 border-b border-zinc-200/70 bg-[#fafafa]/85 backdrop-blur-md transition-colors dark:border-white/[0.06] dark:bg-[#0a0b0b]/85"
    >
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        {/* MaXel-inspired Wordmark with Mint Circle Accent */}
        <a
          href="#about"
          className="group flex flex-col leading-none focus:outline-none"
          aria-label={PROFILE.name}
        >
          <span className="relative inline-flex items-center font-display text-xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
            <span>Ach</span>
            <span className="relative mx-[1px] inline-flex items-center justify-center px-0.5">
              <span
                aria-hidden="true"
                className="absolute h-6 w-6 rounded-full bg-emerald-500/85 transition-transform duration-300 group-hover:scale-110 dark:bg-[#1ee0a8]"
              />
              <span className="relative z-10 text-zinc-950 dark:text-[#0a0b0b]">r</span>
            </span>
            <span>af</span>
          </span>
          <span className="mt-0.5 text-[9px] font-medium tracking-[0.12em] text-zinc-500 lowercase dark:text-zinc-400">
            software engineer
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-2 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-emerald-700 dark:text-[#1ee0a8]'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white'
                }`}
              >
                {UI_COPY.nav[item.key][lang]}
                {isActive && (
                  <motion.span
                    layoutId="navUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-emerald-600 dark:bg-[#1ee0a8]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2.5">
          {/* Language Switcher */}
          <div
            className="flex items-center rounded-lg border border-zinc-200 bg-white p-0.5 text-[11px] font-semibold dark:border-white/[0.1] dark:bg-white/[0.03]"
            role="group"
            aria-label="Language"
          >
            {(['en', 'fr'] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`relative rounded-md px-2 py-1 uppercase transition-colors ${
                    active
                      ? 'text-white dark:text-[#0a0b0b]'
                      : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="langSwitchBg"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-emerald-600 dark:bg-[#1ee0a8]"
                    />
                  )}
                  <span className="relative z-10">{code}</span>
                </button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          {/* MaXel-style Mint Outlined CTA Button */}
          <a
            href="#contact"
            className="group hidden h-9 items-center gap-2.5 rounded-lg border border-emerald-600/80 bg-transparent px-4 text-xs font-medium text-zinc-950 transition-colors hover:bg-emerald-600/10 sm:inline-flex dark:border-[#1ee0a8]/75 dark:text-white dark:hover:bg-[#1ee0a8]/12"
          >
            <span>{UI_COPY.nav.startProject[lang]}</span>
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-zinc-950 text-white transition-transform duration-200 group-hover:translate-x-0.5 dark:bg-white dark:text-[#0a0b0b]">
              <ArrowRight className="h-2.5 w-2.5" />
            </span>
          </a>

          {/* Mobile Menu */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 lg:hidden dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-zinc-300"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-zinc-200 bg-white lg:hidden dark:border-white/[0.08] dark:bg-[#111313]"
          >
            <nav className="flex flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium ${
                      isActive
                        ? 'bg-emerald-500/10 text-emerald-700 dark:bg-[#1ee0a8]/10 dark:text-[#1ee0a8]'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {UI_COPY.nav[item.key][lang]}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-600/80 px-4 py-2.5 text-sm font-medium text-zinc-950 dark:border-[#1ee0a8]/75 dark:text-white"
              >
                <FileText className="h-4 w-4" />
                {UI_COPY.hero.ctaPrimary[lang]}
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
