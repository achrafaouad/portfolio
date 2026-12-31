# Achraf Aouad — Personal Engineering Portfolio

Bilingual (**English / French**) personal portfolio built with **React 19, Vite, TypeScript, Tailwind CSS v4, and Framer Motion**.

- **Live URL (GitHub Pages):** https://achrafaouad.github.io/portfolio/

## Local Development

```powershell
npm.cmd install
npm.cmd run dev
```

## Deploy to GitHub Pages (From `gh-pages` Branch)

1. Run the deploy command to build `dist/` and push it to the `gh-pages` branch:

   ```powershell
   npm.cmd run deploy
   ```

2. On GitHub, open **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `gh-pages` and **`/ (root)`**
   - Click **Save**

Your portfolio will be live at **https://achrafaouad.github.io/portfolio/** within ~1 minute.

## Customization

- Update profile info, projects, experience, certifications, or social links in `src/data/portfolioData.ts`.
- Portrait assets live in `public/profile-cutout.png` (hero) and `public/profile.jpg` (printable CV modal).
