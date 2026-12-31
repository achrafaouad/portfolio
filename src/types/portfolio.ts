export type Language = 'en' | 'fr';
export type Theme = 'dark' | 'light';

export interface LocalizedText {
  en: string;
  fr: string;
}

export type ProjectCategory = 'all' | 'gis' | 'fullstack' | 'ai' | 'platform';

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  domain: LocalizedText;
  organization: string;
  period: LocalizedText;
  categories: Exclude<ProjectCategory, 'all'>[];
  summary: LocalizedText;
  challenge: LocalizedText;
  highlights: {
    en: string[];
    fr: string[];
  };
  outcome: LocalizedText;
  stack: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  current?: boolean;
  summary: LocalizedText;
  achievements: {
    lead: LocalizedText;
    detail: LocalizedText;
  }[];
  stack: string[];
}

export interface SkillGroup {
  id: string;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
  items: string[];
}

export interface EngineeringPractice {
  title: LocalizedText;
  description: LocalizedText;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialType: LocalizedText;
  featured?: boolean;
  description: LocalizedText;
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  institution: LocalizedText;
  date: LocalizedText;
}

export interface SpokenLanguage {
  name: LocalizedText;
  level: LocalizedText;
}
