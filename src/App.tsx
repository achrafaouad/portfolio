import { useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ScrollProgress } from './components/ScrollProgress';
import { SkillsSection } from './components/SkillsSection';
import { PROJECTS } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { usePortfolioPreferences } from './hooks/usePortfolioPreferences';
import type { ProjectItem } from './types/portfolio';

const SECTION_IDS = ['about', 'projects', 'experience', 'skills', 'credentials', 'contact'];

export function App() {
  const { lang, setLang, theme, toggleTheme } = usePortfolioPreferences();
  const activeSection = useActiveSection(SECTION_IDS);

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const selectedProject: ProjectItem | null = useMemo(() => {
    if (!selectedProjectId) return null;
    return PROJECTS.find((p) => p.id === selectedProjectId) ?? null;
  }, [selectedProjectId]);

  return (
    <MotionConfig reducedMotion="never">
      <div className="min-h-screen bg-[#fafafa] text-zinc-900 transition-colors dark:bg-[#0a0b0b] dark:text-zinc-100">
        <Navbar
          lang={lang}
          setLang={setLang}
          theme={theme}
          toggleTheme={toggleTheme}
          activeSection={activeSection}
          onOpenResume={() => setResumeOpen(true)}
        />
        <ScrollProgress />

        <main className={resumeOpen ? 'print:hidden' : undefined}>
          <Hero lang={lang} onOpenResume={() => setResumeOpen(true)} />
          <ProjectsSection
            lang={lang}
            onSelectProject={(project) => setSelectedProjectId(project.id)}
          />
          <ExperienceSection lang={lang} />
          <SkillsSection lang={lang} />
          <CredentialsSection lang={lang} />
          <ContactSection lang={lang} />
        </main>

        <Footer lang={lang} />

        <ProjectModal
          project={selectedProject}
          lang={lang}
          onClose={() => setSelectedProjectId(null)}
        />

        <ResumeModal open={resumeOpen} lang={lang} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
