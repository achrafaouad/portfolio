import type { ComponentType } from 'react';
import { FaJava } from 'react-icons/fa6';
import { GrOracle } from 'react-icons/gr';
import {
  SiAngular,
  SiApachekafka,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiHibernate,
  SiJavascript,
  SiJira,
  SiJunit5,
  SiKeycloak,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedux,
  SiSonarqubeserver,
  SiSpringboot,
  SiTypescript,
} from 'react-icons/si';
import { Boxes, CheckSquare, Database, Globe2, Network } from 'lucide-react';

export interface TechBrandMeta {
  icon: ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
  spinOnHover?: boolean;
}

const TECH_BRAND_MAP: Record<string, TechBrandMeta> = {
  java: { icon: FaJava, color: '#F89820' },
  'java 17 (ocp)': { icon: FaJava, color: '#F89820' },
  'java 17': { icon: FaJava, color: '#F89820' },
  'java 8': { icon: FaJava, color: '#F89820' },
  'spring boot': { icon: SiSpringboot, color: '#6DB33F' },
  'hibernate / jpa': { icon: SiHibernate, color: '#BCAE79' },
  angular: { icon: SiAngular, color: '#DD0031' },
  react: { icon: SiReact, color: '#61DAFB', spinOnHover: true },
  redux: { icon: SiRedux, color: '#764ABC' },
  typescript: { icon: SiTypescript, color: '#3178C6' },
  'javascript (es6+)': { icon: SiJavascript, color: '#F7DF1E' },
  postgresql: { icon: SiPostgresql, color: '#4169E1' },
  postgis: { icon: SiPostgresql, color: '#1EE0A8' },
  'oracle spatial': { icon: GrOracle, color: '#F80000' },
  'oracle db': { icon: GrOracle, color: '#F80000' },
  oracle: { icon: GrOracle, color: '#F80000' },
  mongodb: { icon: SiMongodb, color: '#47A248' },
  mysql: { icon: SiMysql, color: '#4479A1' },
  docker: { icon: SiDocker, color: '#2496ED' },
  'apache kafka': { icon: SiApachekafka, color: '#E4E4E7' },
  kafka: { icon: SiApachekafka, color: '#E4E4E7' },
  python: { icon: SiPython, color: '#3776AB' },
  'github actions': { icon: SiGithubactions, color: '#2088FF' },
  sonarqube: { icon: SiSonarqubeserver, color: '#4E9BCD' },
  keycloak: { icon: SiKeycloak, color: '#4D96FF' },
  junit: { icon: SiJunit5, color: '#25A162' },
  'git (github / gitlab)': { icon: SiGit, color: '#F05032' },
  git: { icon: SiGit, color: '#F05032' },
  jira: { icon: SiJira, color: '#2684FF' },
  microservices: { icon: Boxes, color: '#1EE0A8' },
  'restful apis': { icon: Network, color: '#1EE0A8' },
  sql: { icon: Database, color: '#94A3B8' },
  mapfish: { icon: Globe2, color: '#1EE0A8' },
  'squash tm': { icon: CheckSquare, color: '#1EE0A8' },
};

export function getTechBrand(name: string): TechBrandMeta {
  const key = name.trim().toLowerCase();
  return TECH_BRAND_MAP[key] ?? { icon: Boxes, color: '#1EE0A8' };
}

export const CORE_STACK_LOGOS = [
  { name: 'Java 17', key: 'java' },
  { name: 'Spring Boot', key: 'spring boot' },
  { name: 'Angular', key: 'angular' },
  { name: 'React', key: 'react' },
  { name: 'TypeScript', key: 'typescript' },
  { name: 'PostGIS', key: 'postgis' },
  { name: 'PostgreSQL', key: 'postgresql' },
  { name: 'Docker', key: 'docker' },
  { name: 'Apache Kafka', key: 'apache kafka' },
  { name: 'Oracle Spatial', key: 'oracle spatial' },
  { name: 'Python', key: 'python' },
  { name: 'MongoDB', key: 'mongodb' },
  { name: 'GitHub Actions', key: 'github actions' },
  { name: 'SonarQube', key: 'sonarqube' },
  { name: 'Keycloak', key: 'keycloak' },
] as const;
