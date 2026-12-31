# Achraf Aouad — Personal Engineering Portfolio

<p align="left">
  <a href="https://achrafaouad.github.io/portfolio/">
    <img src="https://img.shields.io/badge/Live_Demo-achrafaouad.github.io/portfolio-1EE0A8?style=for-the-badge&logo=githubpages&logoColor=0A0B0B&labelColor=121414" alt="Live Demo" />
  </a>
  <img src="https://img.shields.io/badge/React-19-121414?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-121414?style=for-the-badge&logo=typescript&logoColor=3178C6" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-121414?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Vite-6-121414?style=for-the-badge&logo=vite&logoColor=646CFF" alt="Vite 6" />
</p>

Bilingual (**English / French**) personal engineering portfolio showcasing full-stack Java / Spring Boot architecture, Web GIS systems (PostGIS, Oracle Spatial, MapFish), national infrastructure platforms, and enterprise digital transformation projects.

**Live Site:** [https://achrafaouad.github.io/portfolio/](https://achrafaouad.github.io/portfolio/)

---

## Key Features

- **Bilingual EN / FR Switcher** — Complete localization with persistent `localStorage` preference.
- **Dark & Light Themes** — Obsidian & mint-emerald dark aesthetic with a clean light theme toggle.
- **Editorial Hero & Smooth Motion** — Centered borderless studio portrait, masked Framer Motion entrance choreography, scroll parallax, floating stack medallions, and an interactive technology logo strip.
- **Filterable Case Studies** — Animated category filters (`Web GIS`, `Full-Stack`, `AI & GED`, `Transformation`) paired with a slide-over case study drawer.
- **Recruiter-Ready Printable CV** — Dedicated Resume modal with `@media print` styling for clean PDF export.
- **Direct Contact Tools** — One-click copy for email and phone plus a zero-backend email composer.

---

## Project Structure

```text
portfolio/
├── public/
│   ├── favicon.svg
│   ├── profile-cutout.png     # Seamless borderless hero portrait
│   ├── profile.jpg            # Formal headshot for printable CV
│   └── .nojekyll
├── src/
│   ├── components/            # Modular UI sections, modals & tech logo registry
│   ├── data/portfolioData.ts  # Centralized bilingual portfolio content
│   ├── hooks/                 # Theme, language & scroll-spy hooks
│   ├── types/portfolio.ts     # Strict TypeScript interfaces
│   ├── App.tsx
│   └── index.css
├── index.html
└── vite.config.ts
```

---

## Local Development

```bash
npm install
npm run dev
```

Build and preview production bundle:

```bash
npm run build
npm run preview
```

## Deployment (GitHub Pages)

Builds the production bundle with `/portfolio/` base path and publishes `dist/` (including `.nojekyll`) to the `gh-pages` branch:

```bash
npm run deploy
```

---

## License

Released under the [MIT License](LICENSE).
