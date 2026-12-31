import type {
  CertificationItem,
  EducationItem,
  EngineeringPractice,
  ExperienceItem,
  ProjectItem,
  SkillGroup,
  SpokenLanguage,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Achraf Aouad',
  initials: 'AA',
  avatarPath: `${import.meta.env.BASE_URL}profile.jpg`,
  heroCutoutPath: `${import.meta.env.BASE_URL}profile-cutout.png`,
  role: {
    en: 'Software Engineer · Java / Spring Boot & Web GIS',
    fr: 'Ingénieur Logiciel · Java / Spring Boot & Web SIG',
  },
  headline: {
    en: 'Full-stack engineer building reliable enterprise platforms and geospatial web systems.',
    fr: 'Ingénieur Full-Stack concevant des plateformes métier fiables et des systèmes Web SIG.',
  },
  currentAffiliation: {
    en: 'Software Engineer at CID SA · Rabat, Morocco',
    fr: 'Ingénieur Logiciel chez CID SA · Rabat, Maroc',
  },
  location: {
    en: 'Rabat, Morocco',
    fr: 'Rabat, Maroc',
  },
  email: 'achrafaouad7@gmail.com',
  phoneDisplay: '+212 639 011 521',
  phoneHref: '+212639011521',
  linkedinHandle: '@achrafaouad7',
  linkedinUrl: 'https://www.linkedin.com/in/achrafaouad7',
  githubUrl: 'https://github.com/achrafaouad',
  bio: {
    en: 'I hold a State Engineering degree in Geoinformation (FSTT) and an Oracle Certified Professional: Java SE 17 credential. Since 2022, I have designed and shipped full-stack Java/Spring Boot, Angular, React, and PostGIS applications for national infrastructure programs, public-sector institutions, and group-wide digital transformation.',
    fr: "Titulaire d'un Diplôme d'Ingénieur d'État en Géoinformation (FSTT) et certifié Oracle Java SE 17 (OCP), je conçois et déploie depuis 2022 des applications Full-Stack Java/Spring Boot, Angular, React et PostGIS pour des grands programmes d'infrastructure, des institutions publiques et des projets de transformation digitale.",
  },
  facts: [
    {
      label: { en: 'Certification', fr: 'Certification' },
      value: { en: 'Oracle OCP Java SE 17', fr: 'Oracle OCP Java SE 17' },
    },
    {
      label: { en: 'Experience', fr: 'Expérience' },
      value: { en: '4+ years (CID SA & I2S)', fr: '4+ ans (CID SA & I2S)' },
    },
    {
      label: { en: 'Core Focus', fr: 'Spécialité' },
      value: { en: 'Spring Boot, Angular & PostGIS', fr: 'Spring Boot, Angular & PostGIS' },
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'water-highway',
    featured: true,
    title: {
      en: 'Bouregreg–Oued Sebou Water Highway Platform',
      fr: "Plateforme de suivi — Autoroute d'eau Bouregreg–Oued Sebou",
    },
    domain: {
      en: 'National Infrastructure',
      fr: 'Infrastructure Nationale',
    },
    organization: 'I2S Ingénierie',
    period: { en: '2022 – 2023', fr: '2022 – 2023' },
    categories: ['fullstack', 'gis'],
    summary: {
      en: 'End-to-end Angular and Spring Boot platform built to track execution, technical indicators, and field progress across Morocco’s strategic water interconnection megaproject.',
      fr: "Application Angular / Spring Boot développée de bout en bout pour suivre l'avancement, les jalons et les indicateurs techniques du mégaprojet d'autoroute d'eau Bouregreg–Oued Sebou.",
    },
    challenge: {
      en: 'Large multi-stakeholder infrastructure projects require reliable, centralized tracking of execution progress without fragmented spreadsheets or delayed reporting.',
      fr: "Un mégaprojet d'infrastructure impliquant plusieurs acteurs nécessite un pilotage centralisé et fiable de l'avancement sans dispersion des données.",
    },
    highlights: {
      en: [
        'Designed and implemented RESTful backend services in Java 17 / Spring Boot backed by PostgreSQL.',
        'Built clear Angular operational views for engineering teams and project stakeholders.',
        'Set up CI/CD workflows via GitHub Actions to keep releases dependable and fast.',
      ],
      fr: [
        "Conception et développement des services REST en Java 17 / Spring Boot sur PostgreSQL.",
        "Réalisation d'interfaces Angular claires dédiées aux équipes d'ingénierie et de pilotage.",
        'Mise en place de pipelines CI/CD via GitHub Actions pour sécuriser et accélérer les livraisons.',
      ],
    },
    outcome: {
      en: 'Provided a unified real-time steering platform for a national priority water infrastructure program.',
      fr: "Plateforme unifiée de suivi en temps réel au service d'un programme hydraulique national prioritaire.",
    },
    stack: ['Java 17', 'Spring Boot', 'Angular', 'PostgreSQL', 'GitHub Actions'],
  },
  {
    id: 'rabat-busway-gis',
    featured: true,
    title: {
      en: 'Rabat Busway & Green Spaces Web GIS',
      fr: 'Applications Web SIG — Busway & Espaces Verts de Rabat',
    },
    domain: {
      en: 'Web GIS & Urban Mobility',
      fr: 'Web SIG & Mobilité Urbaine',
    },
    organization: 'CID SA',
    period: { en: '2023 – Present', fr: '2023 – Présent' },
    categories: ['gis', 'fullstack'],
    summary: {
      en: 'Architecture and deployment of interactive PostGIS web mapping applications supporting Busway corridor monitoring and municipal green-space management in Rabat.',
      fr: "Architecture et déploiement d'applications web cartographiques sous PostGIS pour le suivi du Busway et la gestion des espaces verts à Rabat.",
    },
    challenge: {
      en: 'Urban engineering teams needed interactive map interfaces backed by accurate spatial querying rather than static desktop GIS exports.',
      fr: "Les équipes d'ingénierie urbaine avaient besoin d'outils cartographiques web dynamiques reliés à des données spatiales fiables plutôt que d'exports statiques.",
    },
    highlights: {
      en: [
        'Modeled spatial tables and optimized PostGIS queries for corridor and asset monitoring.',
        'Delivered containerized Spring Boot and Angular services deployed with Docker.',
        'Integrated SonarQube code quality checks and GitHub Actions pipelines into the workflow.',
      ],
      fr: [
        'Modélisation spatiale et optimisation des requêtes PostGIS pour le suivi des tracés et actifs urbains.',
        'Déploiement conteneurisé via Docker des couches Spring Boot et Angular.',
        'Contrôle continu de la qualité du code avec SonarQube et intégration continue GitHub Actions.',
      ],
    },
    outcome: {
      en: 'Equipped field and management teams with reliable web cartography for day-to-day urban infrastructure tracking.',
      fr: 'Outils cartographiques web fiables au quotidien pour le pilotage des infrastructures urbaines.',
    },
    stack: ['PostGIS', 'PostgreSQL', 'Spring Boot', 'Angular', 'Docker', 'SonarQube'],
  },
  {
    id: 'sned-ged-ai',
    featured: true,
    title: {
      en: 'SNED Electronic Document Management & AI Integration',
      fr: 'Solution GED & Intégration IA — Client SNED',
    },
    domain: {
      en: 'Enterprise EDM & AI',
      fr: 'GED & Intelligence Artificielle',
    },
    organization: 'CID SA',
    period: { en: '2023 – Present', fr: '2023 – Présent' },
    categories: ['ai', 'fullstack'],
    summary: {
      en: 'Electronic Document Management (GED) software engineered for SNED, integrated with an Artificial Intelligence module that automatically categorizes incoming documents.',
      fr: "Développement de la solution logicielle de GED pour le client SNED, intégrant l'interfaçage avec un module d'Intelligence Artificielle dédié à la catégorisation des documents.",
    },
    challenge: {
      en: 'Manual document triage slowed down processing and created inconsistent filing across operational teams.',
      fr: 'Le tri manuel des flux documentaires ralentissait le traitement et nuisait à la cohérence du classement.',
    },
    highlights: {
      en: [
        'Built the core Spring Boot / Angular GED workflows for ingestion, indexing, and retrieval.',
        'Engineered clean API integration connecting the GED backend with the AI classification service.',
        'Packaged and deployed services with Docker, Kafka messaging, and automated quality checks.',
      ],
      fr: [
        "Développement du socle GED Spring Boot / Angular (ingestion, indexation et recherche).",
        "Conception de l'interfaçage fiable entre le backend GED et le module IA de catégorisation.",
        'Déploiement Docker avec Kafka et contrôle qualité automatisé.',
      ],
    },
    outcome: {
      en: 'Automated document classification inside the client’s daily management workflow, cutting manual sorting effort.',
      fr: 'Catégorisation documentaire automatisée directement dans le flux métier, réduisant la charge de tri manuel.',
    },
    stack: ['Java 17', 'Spring Boot', 'Angular', 'Python', 'Kafka', 'Docker'],
  },
  {
    id: 'holding-cid-transformation',
    featured: true,
    title: {
      en: 'Holding CID Digital Transformation & Contract Workflow',
      fr: 'Transformation Digitale Holding CID & Gestion Contrats / Factures',
    },
    domain: {
      en: 'Digital Transformation',
      fr: 'Transformation Digitale',
    },
    organization: 'CID SA',
    period: { en: '2023 – Present', fr: '2023 – Présent' },
    categories: ['fullstack', 'platform'],
    summary: {
      en: 'Built an Angular / Spring Boot invoice and subcontracting contract workflow app from scratch, and contributed to a cross-holding business management rollout with historical data migration and user training.',
      fr: "Réalisation de A à Z d'une application Angular / Spring Boot digitalisant factures et contrats de sous-traitance, et déploiement d'une solution transverse de gestion des affaires pour Holding CID (migration des données & formation).",
    },
    challenge: {
      en: 'Consolidating legacy business records and paper/manual invoice approvals across multiple entities of a holding requires both careful software engineering and hands-on change management.',
      fr: "Unifier la gestion des affaires et digitaliser la validation des factures sur l'ensemble d'un holding exige rigueur technique, migration fiable et accompagnement humain.",
    },
    highlights: {
      en: [
        'Architected and delivered the full-stack invoice and subcontracting workflow from initial specs to production.',
        'Executed historical data migration with validation checks to preserve financial and contract history.',
        'Trained end users directly across business units and mentored engineering interns on their PFE projects.',
      ],
      fr: [
        'Conception et livraison complète du workflow factures et contrats de sous-traitance.',
        'Migration maîtrisée des données historiques avec contrôles d’intégrité.',
        'Formation directe des utilisateurs finaux et encadrement technique de stagiaires PFE.',
      ],
    },
    outcome: {
      en: 'Standardized business and contract tracking across Holding CID with smooth adoption by end users.',
      fr: 'Standardisation du pilotage des affaires sur le holding avec une adoption fluide par les équipes métier.',
    },
    stack: ['Java 17', 'Spring Boot', 'Angular', 'PostgreSQL', 'Docker', 'SonarQube'],
  },
  {
    id: 'world-bank-gis',
    title: {
      en: 'World Bank Co-Financed Projects GIS Portal',
      fr: 'Application Web SIG — Projets cofinancés Banque mondiale',
    },
    domain: {
      en: 'Interactive Web GIS',
      fr: 'Web SIG Interactif',
    },
    organization: 'I2S Ingénierie',
    period: { en: '2022 – 2023', fr: '2022 – 2023' },
    categories: ['gis'],
    summary: {
      en: 'Interactive PostGIS mapping application built to monitor, filter, and steer development projects co-financed by the World Bank.',
      fr: "Application cartographique interactive sous PostGIS dédiée au pilotage et au suivi des projets cofinancés par la Banque mondiale.",
    },
    challenge: {
      en: 'Program leads needed an intuitive spatial overview of geographically dispersed co-financed investments and milestones.',
      fr: "Les responsables de programme avaient besoin d'une vision territoriale claire sur des projets répartis à l'échelle nationale.",
    },
    highlights: {
      en: [
        'Built dynamic PostGIS map layers with interactive filtering and indicator views.',
        'Delivered a maintainable Spring Boot / Angular stack integrated with GitHub Actions CI/CD.',
      ],
      fr: [
        'Développement de couches cartographiques PostGIS interactives avec filtrage et suivi des indicateurs.',
        'Architecture maintenable Spring Boot / Angular avec intégration continue GitHub Actions.',
      ],
    },
    outcome: {
      en: 'Improved territorial visibility and reporting accuracy for co-financed development initiatives.',
      fr: 'Meilleure visibilité territoriale et qualité de reporting pour les projets cofinancés.',
    },
    stack: ['PostGIS', 'PostgreSQL', 'Spring Boot', 'Angular', 'GitHub Actions'],
  },
  {
    id: 'emergency-roadworks',
    title: {
      en: 'Post-Earthquake Roadworks & Monobloc Stations Tools',
      fr: "Suivi Travaux Routiers Post-Séisme & Stations Monoblocs",
    },
    domain: {
      en: 'Custom Business Software',
      fr: 'Applications Métier',
    },
    organization: 'CID SA',
    period: { en: '2023 – Present', fr: '2023 – Présent' },
    categories: ['fullstack', 'platform'],
    summary: {
      en: 'Tailored monitoring applications built for steering post-earthquake emergency roadworks as well as tracking monobloc stations and associated billing statements (décomptes).',
      fr: "Conception d'outils métier sur mesure pour le pilotage des travaux routiers d'urgence (post-séisme) ainsi que le suivi des stations monoblocs et décomptes associés.",
    },
    challenge: {
      en: 'Urgent post-earthquake infrastructure interventions required quick turnaround on purpose-built tracking and billing software.',
      fr: "Les interventions routières d'urgence post-séisme exigeaient des outils fiables, livrés rapidement et adaptés au terrain.",
    },
    highlights: {
      en: [
        'Translated field and financial tracking requirements into dedicated Angular / Spring Boot modules.',
        'Structured billing statement (décompte) calculations and operational progress tracking.',
      ],
      fr: [
        'Traduction rapide des besoins terrain et financiers en modules Angular / Spring Boot dédiés.',
        'Structuration du suivi des décomptes associés et de l’avancement opérationnel.',
      ],
    },
    outcome: {
      en: 'Supported rapid field coordination and accurate financial follow-up on critical roadworks.',
      fr: 'Appui direct à la coordination terrain et au suivi financier des chantiers urgents.',
    },
    stack: ['Java 17', 'Spring Boot', 'Angular', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'road-diagnostics-gis',
    title: {
      en: 'Road Degradation Diagnostics & Georeferenced Video GIS',
      fr: 'Diagnostic des dégradations routières & vidéos géoréférencées',
    },
    domain: {
      en: 'Spatial Data Engineering',
      fr: 'Ingénierie Géospatiale',
    },
    organization: 'I2S Ingénierie (PFE)',
    period: { en: 'Mar 2022 – Sept 2022', fr: 'Mars 2022 – Sept 2022' },
    categories: ['gis', 'fullstack'],
    summary: {
      en: 'Real-time road network platform cleansing raw road data into Oracle Spatial referenced networks, diagnosing point/linear degradations, and synchronizing georeferenced road videos with MapFish.',
      fr: "Plateforme temps réel de gestion routière : data cleansing vers des réseaux référencés Oracle Spatial, diagnostic d'événements ponctuels/linéaires et synchronisation de vidéos géoréférencées avec MapFish.",
    },
    challenge: {
      en: 'Raw road survey data is noisy and difficult to inspect without linking spatial degradation events directly to visual road footage.',
      fr: 'Les données routières brutes sont hétérogènes et difficiles à diagnostiquer sans relier directement les événements spatiaux aux vidéos terrain.',
    },
    highlights: {
      en: [
        'Built data cleansing pipelines converting raw road surveys into referenced Oracle Spatial networks.',
        'Engineered dynamic diagnostic queries for complex point and linear spatial events.',
        'Created a multimedia module synchronizing georeferenced videos along the road trace with dynamic MapFish maps.',
      ],
      fr: [
        'Traitement et data cleansing de données brutes vers des réseaux référencés optimisés sous Oracle Spatial.',
        "Moteur d'analyse dynamique d'événements spatiaux complexes (ponctuels et linéaires).",
        'Module innovant synchronisant vidéos géoréférencées sur le tracé routier et génération de cartes via MapFish.',
      ],
    },
    outcome: {
      en: 'Delivered an end-to-end real-time road diagnostic web application combining spatial analytics and synchronized video.',
      fr: "Application web complète combinant analyse spatiale et vidéo géoréférencée pour l'inspection routière.",
    },
    stack: ['Java 8', 'Spring Boot', 'Angular', 'Oracle Spatial', 'MapFish', 'Python'],
  },
  {
    id: 'habitat-fim-platform',
    title: {
      en: 'HABITAT BTP Qualification SI & FIM Processing Tools',
      fr: 'SI Qualification BTP (HABITAT) & Outils Fichiers FIM',
    },
    domain: {
      en: 'Workflows & Multi-Platform',
      fr: 'Dématérialisation & Multi-plateformes',
    },
    organization: 'I2S Ingénierie',
    period: { en: '2022 – 2023', fr: '2022 – 2023' },
    categories: ['platform', 'fullstack'],
    summary: {
      en: 'Information system for HABITAT automating construction company (BTP) qualification, plus React/Redux web and desktop utilities integrated with MongoDB for optimizing FIM files.',
      fr: "Système d'information pour le client HABITAT automatisant la qualification des entreprises de BTP, complété par des outils web (React / Redux) et desktop sous MongoDB pour traiter les fichiers FIM.",
    },
    challenge: {
      en: 'Automating administrative qualification workflows while providing fast tooling for heavy FIM file processing across web and desktop environments.',
      fr: 'Dématérialiser la qualification BTP tout en offrant des outils rapides sur web et desktop pour traiter des fichiers FIM volumineux.',
    },
    highlights: {
      en: [
        'Designed the HABITAT qualification workflow system automating BTP contractor dossiers.',
        'Developed React / Redux web tools and desktop utilities backed by MongoDB for FIM optimization.',
      ],
      fr: [
        "Conception du système d'information HABITAT automatisant la qualification des entreprises BTP.",
        'Création d’outils web (React / Redux) et desktop avec MongoDB pour optimiser les fichiers FIM.',
      ],
    },
    outcome: {
      en: 'Reduced administrative processing friction and accelerated recurring FIM dataset preparation.',
      fr: 'Fluidification des dossiers de qualification BTP et accélération du traitement des fichiers FIM.',
    },
    stack: ['React', 'Redux', 'MongoDB', 'Java 17', 'Spring Boot', 'Python'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'cid-sa',
    company: 'CID SA',
    role: {
      en: 'Software Design & Development Engineer',
      fr: "Ingénieur d'Étude et de Développement",
    },
    period: {
      en: 'Sept 2023 — Present',
      fr: 'Sept 2023 — Présent',
    },
    location: {
      en: 'Rabat, Morocco',
      fr: 'Rabat, Maroc',
    },
    current: true,
    summary: {
      en: 'Full-stack enterprise platforms, PostGIS web mapping systems, AI-integrated GED software, DevOps pipelines, and Holding CID digital transformation.',
      fr: "Applications métier Full-Stack, cartographie Web SIG PostGIS, solution GED interfacée à l'IA, pratiques DevOps et transformation digitale du Holding CID.",
    },
    achievements: [
      {
        lead: { en: 'Full-Stack Applications', fr: 'Développement Full-Stack' },
        detail: {
          en: 'Built an Angular / Spring Boot application from scratch to digitalize invoice and subcontracting contract management workflows.',
          fr: "Réalisation de A à Z d'une application Angular / Spring Boot digitalisant la gestion des factures et contrats de sous-traitance.",
        },
      },
      {
        lead: { en: 'Web GIS & PostGIS', fr: 'Expertise SIG & Géospatiale' },
        detail: {
          en: 'Architected and deployed PostGIS web mapping applications for Rabat Busway tracking and green spaces management.',
          fr: "Architecture et déploiement d'applications cartographiques PostGIS pour le suivi du Busway et des espaces verts à Rabat.",
        },
      },
      {
        lead: { en: 'Custom Business Systems', fr: 'Applications Métier' },
        detail: {
          en: 'Delivered custom tracking tools for monobloc stations & billing statements and steered post-earthquake emergency roadworks.',
          fr: "Conception d'outils de suivi (stations monoblocs, décomptes associés) et pilotage des travaux routiers d'urgence post-séisme.",
        },
      },
      {
        lead: { en: 'GED & AI Integration', fr: 'Intégration GED / IA' },
        detail: {
          en: 'Developed the GED solution for SNED, interfacing with an AI module dedicated to document categorization.',
          fr: "Développement de la GED pour le client SNED avec interfaçage d'un module d'Intelligence Artificielle de catégorisation.",
        },
      },
      {
        lead: { en: 'DevOps & Quality', fr: 'Architecture & DevOps' },
        detail: {
          en: 'Containerized deployments via Docker, automated CI/CD with GitHub Actions, Kafka integration, and SonarQube code quality gates.',
          fr: 'Déploiement Docker, pipelines CI/CD GitHub Actions, Kafka et garantie de la qualité du code avec SonarQube.',
        },
      },
      {
        lead: { en: 'Digital Transformation & Mentoring', fr: 'Transformation Digitale & Mentorat' },
        detail: {
          en: 'Member of Holding CID’s digital transformation team (cross-holding rollout, historical data migration, user training) and technical mentor for engineering PFE interns.',
          fr: "Membre de l'équipe de transformation digitale (solution transverse Holding CID, migration historique, formation utilisateurs) et encadrement de stagiaires PFE.",
        },
      },
    ],
    stack: [
      'Java 17',
      'Spring Boot',
      'Angular',
      'PostgreSQL',
      'PostGIS',
      'Docker',
      'Kafka',
      'GitHub Actions',
      'SonarQube',
      'Python',
    ],
  },
  {
    id: 'i2s-engineer',
    company: 'I2S Ingénierie',
    role: {
      en: 'Software Design & Development Engineer',
      fr: "Ingénieur d'Étude et de Développement",
    },
    period: {
      en: 'Sept 2022 — Sept 2023',
      fr: 'Sept 2022 — Sept 2023',
    },
    location: {
      en: 'Morocco',
      fr: 'Maroc',
    },
    summary: {
      en: 'National water-highway monitoring platform, World Bank Web GIS, contractor qualification workflows, and React/MongoDB tooling.',
      fr: "Plateforme d'autoroute d'eau, Web SIG Banque mondiale, dématérialisation BTP et outils multi-plateformes React / MongoDB.",
    },
    achievements: [
      {
        lead: { en: 'Water Highway Megaproject', fr: "Mégaprojet Autoroute d'Eau" },
        detail: {
          en: 'Delivered the Angular / Spring Boot tracking platform for the Bouregreg–Oued Sebou Water Highway megaproject.',
          fr: "Réalisation de la plateforme Angular / Spring Boot de suivi du mégaprojet d'autoroute d'eau Bouregreg–Oued Sebou.",
        },
      },
      {
        lead: { en: 'World Bank Web GIS', fr: 'Expertise Web SIG' },
        detail: {
          en: 'Developed an interactive PostGIS mapping application to steer and monitor World Bank co-financed projects.',
          fr: "Développement d'une application cartographique interactive (PostGIS) dédiée aux projets cofinancés par la Banque mondiale.",
        },
      },
      {
        lead: { en: 'Workflow Digitalization', fr: 'Dématérialisation & Workflows' },
        detail: {
          en: 'Designed the information system for HABITAT automating the qualification of BTP construction companies.',
          fr: "Conception du système d'information pour le client HABITAT automatisant la qualification des entreprises de BTP.",
        },
      },
      {
        lead: { en: 'Multi-Platform & CI/CD', fr: 'Multi-plateformes & DevOps' },
        detail: {
          en: 'Built React / Redux web tools and desktop utilities with MongoDB for FIM file optimization, supported by GitHub Actions CI/CD.',
          fr: "Création d'outils web (React / Redux) et desktop avec MongoDB pour les fichiers FIM, et mise en place de CI/CD GitHub Actions.",
        },
      },
    ],
    stack: [
      'Java 17',
      'Spring Boot',
      'Angular',
      'React',
      'Redux',
      'PostgreSQL',
      'PostGIS',
      'MongoDB',
      'Python',
      'GitHub Actions',
    ],
  },
  {
    id: 'i2s-pfe',
    company: 'I2S Ingénierie',
    role: {
      en: 'Graduation Project (PFE) — Geospatial & Full-Stack Engineer',
      fr: 'PFE — Ingénieur Géoinformation & Full-Stack',
    },
    period: {
      en: 'Mar 2022 — Sept 2022',
      fr: 'Mars 2022 — Sept 2022',
    },
    location: {
      en: 'Morocco',
      fr: 'Maroc',
    },
    summary: {
      en: 'Real-time road network management and degradation diagnostic platform built on Oracle Spatial, MapFish, Angular, and Spring Boot.',
      fr: 'Plateforme temps réel de suivi et diagnostic du réseau routier sous Oracle Spatial, MapFish, Angular et Spring Boot.',
    },
    achievements: [
      {
        lead: { en: 'Geospatial Data Engineering', fr: 'Ingénierie de la Donnée Géospatiale' },
        detail: {
          en: 'Cleansed and converted raw road datasets into referenced road networks modeled and optimized in Oracle Spatial.',
          fr: 'Data cleansing et conversion de données routières brutes en réseaux référencés modélisés sous Oracle Spatial.',
        },
      },
      {
        lead: { en: 'Spatial Diagnostics', fr: "Système d'Analyse Avancée" },
        detail: {
          en: 'Designed a dynamic road degradation diagnostic platform analyzing complex point and linear spatial events.',
          fr: "Plateforme dynamique de diagnostic des dégradations routières intégrant l'analyse d'événements ponctuels et linéaires.",
        },
      },
      {
        lead: { en: 'Georeferenced Video & Web App', fr: 'Cartographie Multimédia & Full-Stack' },
        detail: {
          en: 'Built a module synchronizing georeferenced videos on road traces with dynamic MapFish maps inside an Angular / Spring Boot app.',
          fr: "Module de synchronisation de vidéos géoréférencées avec cartes dynamiques MapFish au sein d'une application Angular / Spring Boot.",
        },
      },
    ],
    stack: ['Java 8', 'Spring Boot', 'Angular', 'Oracle Spatial', 'MapFish', 'PostgreSQL', 'Python'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    index: '01',
    title: { en: 'Backend & Architecture', fr: 'Backend & Architecture' },
    description: {
      en: 'Maintainable Java services, clean APIs, and distributed messaging.',
      fr: 'Services Java maintenables, API RESTful et architectures distribuées.',
    },
    items: [
      'Java 17 (OCP)',
      'Java 8',
      'Spring Boot',
      'Hibernate / JPA',
      'Microservices',
      'RESTful APIs',
      'Apache Kafka',
      'Python',
      'SQL',
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: { en: 'Frontend Engineering', fr: 'Développement Frontend' },
    description: {
      en: 'Responsive enterprise interfaces and interactive spatial dashboards.',
      fr: 'Interfaces métier réactives et tableaux de bord cartographiques.',
    },
    items: ['Angular', 'TypeScript', 'React', 'Redux', 'JavaScript (ES6+)'],
  },
  {
    id: 'gis-data',
    index: '03',
    title: { en: 'Web GIS & Databases', fr: 'Web SIG & Bases de Données' },
    description: {
      en: 'Spatial indexing, linear referencing, relational and document stores.',
      fr: 'Indexation spatiale, référencement linéaire, bases SQL et NoSQL.',
    },
    items: ['PostGIS', 'PostgreSQL', 'Oracle Spatial', 'Oracle DB', 'MapFish', 'MongoDB', 'MySQL'],
  },
  {
    id: 'devops',
    index: '04',
    title: { en: 'DevOps, Security & QA', fr: 'DevOps, Sécurité & Qualité' },
    description: {
      en: 'Containerization, CI/CD automation, IAM, and continuous code inspection.',
      fr: 'Conteneurisation, CI/CD, gestion des accès et qualité logicielle.',
    },
    items: [
      'Docker',
      'GitHub Actions',
      'SonarQube',
      'Keycloak',
      'JUnit',
      'Git (GitHub / GitLab)',
      'Jira',
      'Squash TM',
    ],
  },
];

export const ENGINEERING_PRACTICES: EngineeringPractice[] = [
  {
    title: { en: 'Software Quality', fr: 'Qualité logicielle' },
    description: {
      en: 'Clean Code principles, Design Patterns, peer Git Code Reviews, and unit & integration testing.',
      fr: 'Principes Clean Code, Design Patterns, Code Review (Git) et tests unitaires / intégration.',
    },
  },
  {
    title: { en: 'Digital Transformation', fr: 'Transformation digitale' },
    description: {
      en: 'Legacy data migration, holding-wide rollouts, and hands-on training for end users.',
      fr: 'Migration de données historiques, déploiement transverse et formation des utilisateurs finaux.',
    },
  },
  {
    title: { en: 'Collaboration & Mentoring', fr: 'Collaboration & Mentorat' },
    description: {
      en: 'Cross-functional Agile Scrum delivery (Dev, Test, Ops) and technical supervision of PFE interns.',
      fr: 'Travail en équipe Agile Scrum (Dev, Test, Déploiement) et encadrement de stagiaires PFE.',
    },
  },
  {
    title: { en: 'Analysis & Specifications', fr: 'Analyse & Spécifications' },
    description: {
      en: 'Gathering and translating client requirements into pragmatic, tailored technical solutions.',
      fr: 'Recueil, compréhension et restitution des besoins clients en solutions techniques sur mesure.',
    },
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ocp-java-17',
    title: 'Oracle Certified Professional: Java SE 17 Developer',
    issuer: 'Oracle',
    credentialType: { en: 'Professional Certification', fr: 'Certification Professionnelle' },
    featured: true,
    description: {
      en: 'Validates deep command of Java SE 17 language features, concurrency, streams, modules, and enterprise APIs.',
      fr: 'Valide la maîtrise approfondie de Java SE 17, la concurrence, les streams, la modularité et les API entreprise.',
    },
  },
  {
    id: 'spring-microservices',
    title: 'Master Course on Microservices in Spring Boot',
    issuer: 'EazyByts.com',
    credentialType: { en: 'Architecture Course', fr: 'Formation Architecture' },
    description: {
      en: 'Distributed microservices patterns, resilience, event-driven design, and production Spring Boot.',
      fr: 'Conception microservices distribuée, résilience, événements et mise en production Spring Boot.',
    },
  },
  {
    id: 'scrum-sfpc',
    title: 'Scrum Foundation Professional Certificate (SFPC)',
    issuer: 'CertiProf',
    credentialType: { en: 'Agile Methodology', fr: 'Méthodologie Agile' },
    description: {
      en: 'Agile delivery framework, sprint planning, and cross-functional team practices.',
      fr: 'Cadre Agile Scrum, gestion itérative par sprints et pratiques collaboratives.',
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'fstt-engineer',
    degree: {
      en: 'State Engineering Degree in Geoinformation',
      fr: "Diplôme d'Ingénieur d'État en Géoinformation",
    },
    institution: {
      en: 'Faculty of Sciences and Technologies of Tangier (FSTT)',
      fr: 'Faculté des Sciences et Techniques de Tanger — FSTT',
    },
    date: { en: 'Sept 2022', fr: 'Sept 2022' },
  },
  {
    id: 'fstt-deust',
    degree: {
      en: 'DEUST in Mathematics, Physics, Chemistry & Computer Science',
      fr: 'DEUST en Mathématiques, Physique, Chimie, Informatique',
    },
    institution: {
      en: 'Faculty of Sciences and Technologies of Tangier (FSTT)',
      fr: 'Faculté des Sciences et Techniques de Tanger — FSTT',
    },
    date: { en: 'Jul 2019', fr: 'Juil 2019' },
  },
  {
    id: 'bac',
    degree: {
      en: 'Baccalaureate in Physical Sciences',
      fr: 'Baccalauréat Option Sciences Physiques',
    },
    institution: {
      en: 'Lycée Ibno Rochd, Rabat',
      fr: 'Lycée Ibno Rochd, Rabat',
    },
    date: { en: 'Jul 2017', fr: 'Juil 2017' },
  },
];

export const LANGUAGES: SpokenLanguage[] = [
  {
    name: { en: 'Arabic', fr: 'Arabe' },
    level: { en: 'Native', fr: 'Langue maternelle' },
  },
  {
    name: { en: 'French', fr: 'Français' },
    level: { en: 'Fluent — Read, written, spoken', fr: 'Courant — Lu, écrit, parlé' },
  },
  {
    name: { en: 'English', fr: 'Anglais' },
    level: { en: 'Fluent — Read, written, spoken', fr: 'Courant — Lu, écrit, parlé' },
  },
];

export const UI_COPY = {
  nav: {
    about: { en: 'Home', fr: 'Accueil' },
    projects: { en: 'Portfolio', fr: 'Projets' },
    experience: { en: 'Experience', fr: 'Expérience' },
    skills: { en: 'Skills', fr: 'Compétences' },
    credentials: { en: 'Credentials', fr: 'Parcours' },
    contact: { en: 'Contact', fr: 'Contact' },
    resume: { en: 'Resume', fr: 'CV' },
    startProject: { en: 'Start a Project', fr: 'Me Contacter' },
  },
  hero: {
    displayLine1: { en: 'Build', fr: 'Bâtir' },
    displayLine2: { en: 'Digital', fr: 'Systèmes' },
    displayLine3: { en: 'Systems', fr: 'Digitaux' },
    rightHeadingLine1: { en: 'Architect. Develop.', fr: 'Concevoir. Coder.' },
    rightHeadingLine2: { en: 'Deliver. Scale.', fr: 'Livrer. Évoluer.' },
    rightSummary: {
      en: 'Full-Stack Java / Spring Boot & Web GIS engineer crafting high-performance enterprise platforms and geospatial solutions tailored to real operations.',
      fr: 'Ingénieur Logiciel Java / Spring Boot & Web SIG concevant des plateformes métier performantes et solutions cartographiques sur mesure.',
    },
    ctaPrimary: { en: 'View Resume', fr: 'Voir le CV' },
    ctaSecondary: { en: 'Selected Work', fr: 'Mes Projets' },
    signature: {
      en: 'Achraf Aouad — Software Engineer · Java Spring Boot & GIS',
      fr: 'Achraf Aouad — Ingénieur Logiciel · Java Spring Boot & SIG',
    },
    ctaWork: { en: 'View selected work', fr: 'Voir mes projets' },
    ctaResume: { en: 'View resume', fr: 'Consulter le CV' },
    ctaContact: { en: 'Get in touch', fr: 'Me contacter' },
  },
  projects: {
    title: { en: 'Selected Work', fr: 'Projets réalisés' },
    subtitle: {
      en: 'Production platforms delivered for national infrastructure, urban mobility GIS, document automation, and enterprise digital transformation.',
      fr: "Applications livrées en production pour des infrastructures nationales, le Web SIG urbain, la GED intelligente et la transformation digitale.",
    },
    filters: {
      all: { en: 'All', fr: 'Tous' },
      gis: { en: 'Web GIS', fr: 'Web SIG' },
      fullstack: { en: 'Full-Stack', fr: 'Full-Stack' },
      ai: { en: 'AI & GED', fr: 'IA & GED' },
      platform: { en: 'Transformation', fr: 'Transformation' },
    },
    readCaseStudy: { en: 'Details', fr: 'Détails' },
    drawerChallenge: { en: 'Context', fr: 'Contexte' },
    drawerContribution: { en: 'What I built', fr: 'Ce que j’ai réalisé' },
    drawerOutcome: { en: 'Outcome', fr: 'Résultat' },
    drawerStack: { en: 'Technologies', fr: 'Technologies' },
    close: { en: 'Close', fr: 'Fermer' },
  },
  experience: {
    title: { en: 'Experience', fr: 'Expériences professionnelles' },
    subtitle: {
      en: 'Over four years delivering backend services, frontend applications, and geospatial systems across engineering consultancies.',
      fr: "Plus de quatre ans à concevoir des services backend, des interfaces web et des solutions géospatiales au sein de bureaux d'études.",
    },
  },
  skills: {
    title: { en: 'Technical Stack & Practices', fr: 'Compétences & pratiques' },
    subtitle: {
      en: 'Core languages, frameworks, spatial databases, and engineering habits I rely on in production.',
      fr: "Langages, frameworks, bases de données spatiales et pratiques d'ingénierie utilisés au quotidien en production.",
    },
    practicesTitle: { en: 'Engineering practices', fr: "Pratiques d'ingénierie" },
  },
  credentials: {
    title: { en: 'Certifications, Education & Languages', fr: 'Certifications, formations & langues' },
    certificationsTitle: { en: 'Certifications', fr: 'Certifications' },
    educationTitle: { en: 'Education', fr: 'Formations' },
    languagesTitle: { en: 'Languages', fr: 'Langues' },
  },
  contact: {
    title: { en: 'Contact', fr: 'Contact' },
    subtitle: {
      en: 'Open to discussing senior Java / Spring Boot roles, Web GIS architecture, or full-stack engineering opportunities.',
      fr: "Disponible pour échanger sur des opportunités Java / Spring Boot, architecture Web SIG ou ingénierie Full-Stack.",
    },
    emailLabel: { en: 'Email', fr: 'E-mail' },
    phoneLabel: { en: 'Phone', fr: 'Téléphone' },
    linkedinLabel: { en: 'LinkedIn', fr: 'LinkedIn' },
    locationLabel: { en: 'Location', fr: 'Localisation' },
    copy: { en: 'Copy', fr: 'Copier' },
    copied: { en: 'Copied', fr: 'Copié' },
    formName: { en: 'Name', fr: 'Nom' },
    formNamePlaceholder: { en: 'Your name', fr: 'Votre nom' },
    formEmail: { en: 'Email', fr: 'E-mail' },
    formEmailPlaceholder: { en: 'you@company.com', fr: 'vous@entreprise.com' },
    formSubject: { en: 'Subject', fr: 'Objet' },
    formSubjectPlaceholder: { en: 'Role, project, or inquiry', fr: 'Poste, projet ou demande' },
    formMessage: { en: 'Message', fr: 'Message' },
    formMessagePlaceholder: {
      en: 'Share a few details about the opportunity or project...',
      fr: 'Présentez brièvement le contexte, le poste ou le projet...',
    },
    sendButton: { en: 'Open in email client', fr: 'Envoyer par e-mail' },
    copyDraftButton: { en: 'Copy message', fr: 'Copier le message' },
    draftCopied: { en: 'Copied to clipboard', fr: 'Copié dans le presse-papiers' },
    formNote: {
      en: 'Opens your default email client addressed to achrafaouad7@gmail.com.',
      fr: 'Ouvre votre messagerie pré-remplie vers achrafaouad7@gmail.com.',
    },
  },
  resumeModal: {
    title: { en: 'Curriculum Vitae — Achraf Aouad', fr: 'Curriculum Vitae — Achraf Aouad' },
    print: { en: 'Print / Save PDF', fr: 'Imprimer / PDF' },
  },
  footer: {
    backToTop: { en: 'Back to top', fr: 'Haut de page' },
  },
};
