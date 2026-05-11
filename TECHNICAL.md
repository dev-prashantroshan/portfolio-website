# Portfolio website — technical reference

Living document for this repository. **Update this file** when you change stack, build output, CI/CD, routing/base path, data shape, or materially new UI behavior (see `.cursor/rules/update-technical-doc.mdc`).

| Field | Value |
|--------|--------|
| **Last reviewed** | 2026-05-12 |
| **Repository name** | `portfolio-website` (GitHub project site) |
| **Live URL** | `https://dev-prashantroshan.github.io/portfolio-website/` |

---

## 1. Purpose and constraints

- **Single-page application (SPA)** — one HTML shell, React mounts into `#root`.
- **Static only** — no backend, no API routes; all content ships as static assets after `vite build`.
- **Hosting** — GitHub Pages (project site under `/portfolio-website/`).
- **No paid UI libraries** — React, Vite, plain CSS.

---

## 2. Stack

| Layer | Choice |
|--------|--------|
| Runtime UI | React 18 |
| Build tool | Vite 5 |
| Language | JavaScript (ES modules, `.jsx`) |
| Styling | Global CSS (`src/styles/global.css`) — CSS variables, glassmorphism, responsive breakpoints |
| Deployment | GitHub Actions → GitHub Pages (artifact deploy) |

---

## 3. Repository layout

```
├── .cursor/rules/          # Cursor agent rules (e.g. keep TECHNICAL.md in sync)
├── .github/workflows/      # CI: build + deploy to Pages
├── public/                 # Copied verbatim to dist root (favicon, resume PDF)
├── src/
│   ├── components/         # Presentational sections + Navbar, FloatingBackground
│   ├── data/               # portfolioData.js — all copy, skills, jobs, projects, contact
│   ├── hooks/              # useActiveSection, useSectionWheelSnap, useTypewriter
│   ├── styles/             # global.css
│   ├── App.jsx             # Composes layout + registers hooks
│   ├── main.jsx            # React root
│   └── sectionConfig.js    # SECTION_IDS — single list for nav, spy, wheel snap
├── index.html              # Shell; %BASE_URL% for Vite asset prefix
├── vite.config.js          # base path for GitHub Pages
├── package.json            # scripts, homepage metadata
├── README.md               # Human-oriented quick start + deploy notes
└── TECHNICAL.md            # This file
```

---

## 4. Build and runtime behavior

### 4.1 Vite `base` path

- **`vite.config.js`** sets `base: '/portfolio-website/'`.
- **Effect:** asset URLs and router-less links must respect `import.meta.env.BASE_URL` where used (e.g. resume download in `Hero.jsx`).
- **Local dev:** open `http://localhost:5173/portfolio-website/` (path required).

### 4.2 Content source

- **`src/data/portfolioData.js`** exports:
  - `profile` — name, title, copy blocks, `contact`, `resumeFile`
  - `skills` — `{ name, category }[]`
  - `experiences` — timeline entries (company, role, dates, bullets)
  - `projects` — cards (name, description, stack)

### 4.3 Section model

- **`src/sectionConfig.js`** exports `SECTION_IDS` — ordered IDs matching `id` on each `<section>` in the DOM.
- Used by **`useActiveSection`** (IntersectionObserver + scroll hint for “Home”) and **`useSectionWheelSnap`** (wheel-based section jumps when at section boundaries).

### 4.4 UX / motion

- **Sticky navbar** — `FloatingBackground` is `position: fixed`; main content scrolls above it.
- **Smooth scroll** — `html { scroll-behavior: smooth; }` plus `scroll-padding-top` for sticky nav clearance.
- **Reduced motion** — `@media (prefers-reduced-motion: reduce)` short-circuits animations and wheel smooth behavior where applicable.
- **Skills cards** — fixed height + hover-only light sweep (`@media (hover: hover) and (pointer: fine)`).
- **Safe areas** — `env(safe-area-inset-*)` on `body` / nav for notched devices.

---

## 5. CI/CD (GitHub Actions)

- **Workflow:** `.github/workflows/deploy.yml`
- **Trigger:** `push` to branch **`main`**
- **Flow:** `actions/checkout` → `setup-node` (20, npm cache) → `npm ci` → `npm run build` → `upload-pages-artifact` (`dist`) → `deploy-pages`
- **Concurrency:** `cancel-in-progress: true` so the latest push wins.
- **Repo setting:** GitHub → **Settings → Pages → Source: GitHub Actions** (not “branch”).

---

## 6. Configuration matrix

| Goal | File(s) |
|------|---------|
| Change copy, skills, jobs, projects, contact | `src/data/portfolioData.js` |
| Change section order or IDs | `src/sectionConfig.js` + matching `id` on each section component |
| Change GitHub Pages URL / subpath | `vite.config.js` (`base`) + `package.json` (`homepage`) + redeploy |
| User/org site at domain root (`base: '/'`) | `vite.config.js` + `homepage` + GitHub repo naming per GitHub docs |
| Resume PDF file name | `public/<file>.pdf` + `profile.resumeFile` in `portfolioData.js` |
| Node version in CI | `.github/workflows/deploy.yml` (`node-version`) |

---

## 7. Outputs

- **`npm run dev`** — Vite dev server with HMR.
- **`npm run build`** — emits **`dist/`** (static files only). Do not commit `dist/` (ignored).
- **Production** — GitHub serves `dist` contents at the `base` URL.

---

## 8. Extension points (safe places to extend)

- New section: add component under `src/components/`, add `<section id="...">` in `App.jsx`, append id to `SECTION_IDS`, extend Navbar labels if needed.
- New global style tokens: `:root` in `global.css`.
- New hook: `src/hooks/` + import in `App.jsx` or the relevant component.

---

## 9. Changelog (maintainers)

Record notable technical changes (deps, CI, base path, new sections, removed features).

| Date | Change |
|------|--------|
| 2026-05-12 | Initial TECHNICAL.md: React+Vite SPA, `portfolioData` SSOT, section wheel snap + active nav, GitHub Actions Pages deploy, `base` `/portfolio-website/`, skills uniform cards + hover sweep. |

---

## 10. How this stays current in Cursor

A project rule (`.cursor/rules/update-technical-doc.mdc`) instructs the AI to **edit `TECHNICAL.md`** when changes affect architecture, dependencies, workflows, `vite.config.js`, `portfolioData` shape, or major UX. After each substantive change, append a row to **§9 Changelog** and bump **Last reviewed** at the top.
