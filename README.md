# PrimalWorkflow (`primalworkflow.com`)

Bilingual (`EN` / `RU`) minimalist studio portfolio and journal built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. Configured for automated **GitHub Pages** deployment and content editing via **Pages CMS (`pagescms.org`)**.

## Structure

- `content/site.json` — editable hero copy, about section, principles, domain, email, and GitHub URL (`EN` / `RU`).
- `content/projects/*.json` — project case studies loaded automatically at build time.
- `content/notes/*.json` — journal entries sorted newest-first (supports `published: false` drafts).
- `public/uploads/` — media library managed directly by Pages CMS.
- `public/CNAME` — custom domain record (`primalworkflow.com`) for GitHub Pages.
- `.pages.yml` — Pages CMS schema configuration.
- `.github/workflows/deploy.yml` — GitHub Actions workflow building `dist/` and deploying to GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

Verify types, tests, and production build:

```bash
npm run lint
npx tsx --test src/utils/preferences.test.ts
npm run build
```

## Replacing the Old Astro Starter in `PrimalCinema/Primalworkflow`

1. Push/sync this project from AI Studio to `PrimalCinema/Primalworkflow` via the **GitHub** button.
2. Delete legacy Astro starter files from the repository if any remain:
   - `astro.config.mjs`
   - `AGENTS.md`
   - `.vscode/`
   - `package-lock.json` (regenerated automatically on `npm install` if needed)
   - Any old Astro files inside `src/pages/`, `src/layouts/`, `src/content/blog/`, etc.
3. In GitHub **Settings → Pages**:
   - **Source**: `GitHub Actions`
   - **Custom domain**: `primalworkflow.com` (picked up from `public/CNAME`).
4. Sign in at **[pagescms.org](https://pagescms.org)** with GitHub and open `PrimalCinema/Primalworkflow`. Every save commits directly to `main` and triggers an automatic rebuild & deploy to GitHub Pages.
