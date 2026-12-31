import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/portfolioData';
import type { Language } from '../types/portfolio';
import { getTechBrand } from './TechLogo';
import { TechLogoStrip } from './TechLogoStrip';

interface HeroProps {
  lang: Language;
  onOpenResume: () => void;
}

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;

const FLOATING_HERO_LOGOS = [
  {
    name: 'Java 17',
    key: 'java',
    positionClass: 'left-[7%] top-[13%] xl:left-[10%]',
    delay: 0.85,
    floatY: [-6, 6, -6],
    duration: 5.4,
  },
  {
    name: 'Spring Boot',
    key: 'spring boot',
    positionClass: 'left-[18%] top-[22%] xl:left-[22%]',
    delay: 0.98,
    floatY: [5, -6, 5],
    duration: 6.2,
  },
  {
    name: 'Angular',
    key: 'angular',
    positionClass: 'right-[18%] top-[22%] xl:right-[22%]',
    delay: 0.92,
    floatY: [-5, 7, -5],
    duration: 5.8,
  },
  {
    name: 'Docker',
    key: 'docker',
    positionClass: 'right-[7%] top-[13%] xl:right-[10%]',
    delay: 1.05,
    floatY: [6, -5, 6],
    duration: 6.5,
  },
  {
    name: 'PostGIS',
    key: 'postgis',
    positionClass: 'left-[10%] bottom-[20%] xl:left-[13%]',
    delay: 1.12,
    floatY: [-5, 6, -5],
    duration: 6.0,
  },
  {
    name: 'React',
    key: 'react',
    positionClass: 'right-[10%] bottom-[20%] xl:right-[13%]',
    delay: 1.18,
    floatY: [6, -6, 6],
    duration: 5.6,
    continuousSpin: true,
  },
] as const;

export function Hero({ lang, onOpenResume }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative flex min-h-[calc(100vh-68px)] flex-col justify-between overflow-hidden bg-[#fafafa] dark:bg-[#0a0b0b]"
    >
      {/* Center Studio Portrait Backdrop (Desktop & Tablet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden items-end justify-center overflow-hidden pb-12 select-none md:flex"
      >
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          initial={{ opacity: 0, y: 28, scale: 1.07, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.95, ease: EASE_CINEMA }}
          className="relative flex h-[84%] max-h-[620px] items-end justify-center"
        >
          <img
            src={PROFILE.heroCutoutPath}
            alt=""
            draggable={false}
            className="h-full w-auto max-w-none object-contain object-bottom opacity-95 transition-all duration-500 dark:brightness-[0.76] dark:contrast-[1.12] dark:saturate-[0.88]"
          />
        </motion.div>

        {/* Cinematic Dark-Studio Atmospheric Vignette (Dark Mode) */}
        <div className="absolute inset-0 hidden dark:block bg-[radial-gradient(ellipse_48%_62%_at_50%_46%,transparent_26%,#0a0b0b_86%)]" />
        <div className="absolute inset-x-0 top-0 hidden h-28 dark:block bg-gradient-to-b from-[#0a0b0b] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 hidden h-48 dark:block bg-gradient-to-t from-[#0a0b0b] via-[#0a0b0b]/80 to-transparent" />

        {/* Soft Clean Vignette (Light Mode) */}
        <div className="absolute inset-0 block dark:hidden bg-[radial-gradient(ellipse_52%_64%_at_50%_46%,transparent_30%,#fafafa_88%)]" />
        <div className="absolute inset-x-0 bottom-0 block h-44 dark:hidden bg-gradient-to-t from-[#fafafa] via-[#fafafa]/85 to-transparent" />
      </div>

      {/* Subtle Floating Core Technology Logos in Open Outer Margins (Desktop lg+) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
        {FLOATING_HERO_LOGOS.map((badge) => {
          const brand = getTechBrand(badge.key);
          const Icon = brand.icon;
          return (
            <motion.div
              key={badge.name}
              initial={{ opacity: 0, scale: 0.75, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: badge.delay, ease: EASE_CINEMA }}
              className={`pointer-events-auto absolute ${badge.positionClass}`}
            >
              <motion.div
                animate={{ y: [...badge.floatY] }}
                transition={{
                  duration: badge.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                whileHover={{ scale: 1.09, y: -3 }}
                className="group flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-white/80 px-3 py-2 shadow-sm backdrop-blur-md transition-colors hover:border-emerald-600/40 dark:border-white/[0.08] dark:bg-[#121414]/80 dark:hover:border-[#1ee0a8]/45"
              >
                {'continuousSpin' in badge && badge.continuousSpin ? (
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                    className="flex items-center justify-center"
                  >
                    <Icon className="h-4 w-4" style={{ color: brand.color }} />
                  </motion.span>
                ) : (
                  <Icon
                    className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ color: brand.color }}
                  />
                )}
                <span className="font-mono text-[11px] font-medium text-zinc-700 dark:text-zinc-300">
                  {badge.name}
                </span>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Main 3-Zone Editorial Hero Composition — Wide Center Face Clearance */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 pb-6 pt-10 sm:px-8 md:py-14 lg:px-12">
        {/* Mobile Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: EASE_CINEMA }}
          className="mx-auto mb-6 flex justify-center md:hidden"
        >
          <img
            src={PROFILE.heroCutoutPath}
            alt={PROFILE.name}
            draggable={false}
            className="h-auto w-[250px] object-contain dark:brightness-[0.82] dark:contrast-[1.1] dark:saturate-[0.9]"
          />
        </motion.div>

        {/* Guaranteed Wide Center Corridor so text NEVER touches face or ears */}
        <div className="grid items-center gap-10 md:grid-cols-[1fr_290px_1fr] md:gap-6 lg:grid-cols-[1fr_360px_1fr] lg:gap-8 xl:grid-cols-[1fr_420px_1fr]">
          {/* Left Flank */}
          <div className="text-center md:pr-2 md:text-right lg:pr-4">
            <h1 className="font-display text-[3.2rem] font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-[4rem] md:text-[3.5rem] lg:text-[4.65rem] xl:text-[5.6rem]">
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  initial={{ y: '115%', x: -24, opacity: 0 }}
                  animate={{ y: '0%', x: 0, opacity: 1 }}
                  transition={{ duration: 0.72, delay: 0.22, ease: EASE_CINEMA }}
                  className="block text-zinc-950 dark:text-white"
                >
                  {UI_COPY.hero.displayLine1[lang]}
                </motion.span>
              </span>

              <span className="block overflow-hidden py-1">
                <motion.span
                  initial={{ y: '115%', x: -32, opacity: 0 }}
                  animate={{ y: '0%', x: 0, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.36, ease: EASE_CINEMA }}
                  className="hero-outline-text block"
                >
                  {UI_COPY.hero.displayLine2[lang]}
                </motion.span>
              </span>

              <span className="block overflow-hidden py-0.5">
                <motion.span
                  initial={{ y: '115%', x: -24, opacity: 0 }}
                  animate={{ y: '0%', x: 0, opacity: 1 }}
                  transition={{ duration: 0.72, delay: 0.5, ease: EASE_CINEMA }}
                  className="block text-zinc-950 dark:text-white"
                >
                  {UI_COPY.hero.displayLine3[lang]}
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.7, ease: EASE_CINEMA }}
              className="mx-auto mt-5 h-[2px] w-16 origin-center bg-emerald-600 md:ml-auto md:mr-0 md:origin-right dark:bg-[#1ee0a8]"
            />
          </div>

          {/* Center Protected Face Window */}
          <div className="hidden md:block" aria-hidden="true" />

          {/* Right Flank */}
          <div className="mx-auto max-w-md text-center md:mx-0 md:max-w-none md:pl-2 md:text-left lg:pl-4">
            <h2 className="font-display text-2xl font-bold leading-[1.18] tracking-[-0.02em] text-zinc-950 sm:text-[1.8rem] md:text-[1.55rem] lg:text-[1.9rem] xl:text-[2.15rem] dark:text-white">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '110%', x: 20, opacity: 0 }}
                  animate={{ y: '0%', x: 0, opacity: 1 }}
                  transition={{ duration: 0.68, delay: 0.34, ease: EASE_CINEMA }}
                  className="block"
                >
                  {UI_COPY.hero.rightHeadingLine1[lang]}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '110%', x: 20, opacity: 0 }}
                  animate={{ y: '0%', x: 0, opacity: 1 }}
                  transition={{ duration: 0.68, delay: 0.48, ease: EASE_CINEMA }}
                  className="block"
                >
                  {UI_COPY.hero.rightHeadingLine2[lang]}
                </motion.span>
              </span>
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.64, ease: EASE_CINEMA }}
              className="mx-auto mt-4 max-w-sm text-sm leading-[1.7] text-zinc-600 sm:text-[15px] md:mx-0 dark:text-zinc-300/90"
            >
              {UI_COPY.hero.rightSummary[lang]}
            </motion.p>

            {/* Dual Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.78, ease: EASE_CINEMA }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenResume}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-zinc-900 px-5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-[#272a2a] dark:text-white dark:hover:bg-[#343838]"
              >
                {UI_COPY.hero.ctaPrimary[lang]}
              </motion.button>

              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                href="#projects"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-emerald-600/80 bg-transparent px-5 text-xs font-medium text-zinc-950 transition-colors hover:bg-emerald-600/10 dark:border-[#1ee0a8]/80 dark:text-white dark:hover:bg-[#1ee0a8]/12"
              >
                {UI_COPY.hero.ctaSecondary[lang]}
              </motion.a>
            </motion.div>

            {/* Quiet Direct Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.92, ease: EASE_CINEMA }}
              className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-zinc-500 md:justify-start dark:text-zinc-400"
            >
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 transition-colors hover:text-emerald-700 dark:hover:text-[#1ee0a8]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 transition-colors hover:text-emerald-700 dark:hover:text-[#1ee0a8]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-700 dark:hover:text-[#1ee0a8]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{PROFILE.email}</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom-Center Signature Caption */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.95, ease: EASE_CINEMA }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-1.5 px-5 pb-5 pt-1 text-center sm:px-6 lg:px-8"
      >
        <div className="inline-flex items-center gap-3 text-xs font-medium text-zinc-800 sm:text-sm dark:text-zinc-200">
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20, delay: 1.02 }}
            className="h-3.5 w-3.5 shrink-0 rounded-full border-[3.5px] border-emerald-600 bg-[#fafafa] dark:border-[#1ee0a8] dark:bg-[#0a0b0b]"
          />
          <span>{UI_COPY.hero.signature[lang]}</span>
        </div>

        <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
          Oracle Certified Java SE 17 · CID SA · {PROFILE.location[lang]}
        </p>
      </motion.div>

      {/* Clean Animated Official Technology Logo Strip */}
      <TechLogoStrip />
    </section>
  );
}
