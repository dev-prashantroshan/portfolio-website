# portfolio-website

A minimal, interactive single-page portfolio for a Full Stack Developer. Built with **React** and **Vite**, styled for a dark, glassmorphic, slightly 3D-inspired look, and ready for **GitHub Pages** as a static site (no backend).

Content lives in `src/data/portfolioData.js` so you can keep it aligned with your resume (for example `PRASHANT_ROSHAN_RESUME`).

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (LTS recommended)

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173/portfolio-website/` because of the GitHub Pages `base` path).

## Build

```bash
npm run build
```

Output is in `dist/`.

## Preview the production build

```bash
npm run preview
```

## Deploy to GitHub Pages

This repo is set up for a **project site** at:

`https://<YOUR_USERNAME>.github.io/portfolio-website/`

### 1. Create the GitHub repository

Create a repository named **`portfolio-website`** on GitHub (or rename in config as below).

### 2. Set `homepage` in `package.json`

Replace `YOUR_USERNAME` in the `homepage` field with your GitHub username:

```json
"homepage": "https://YOUR_USERNAME.github.io/portfolio-website"
```

### 3. Push your code

```bash
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/portfolio-website.git
git push -u origin main
```

### 4. Publish the `dist` folder

**Option A — `gh-pages` script (simple)**

```bash
npm run deploy
```

This runs `vite build` and publishes `dist` to the `gh-pages` branch. In the repo **Settings → Pages**, set **Source** to the **`gh-pages`** branch and **Save**.

**Option B — GitHub Actions**

You can add a workflow that runs `npm ci`, `npm run build`, and uploads `dist` with [actions/upload-pages-artifact](https://github.com/actions/upload-pages-artifact). That avoids committing the `gh-pages` branch locally.

### 5. Resume download

Add your resume PDF under **`public/`** and set **`resumeFile`** in `src/data/portfolioData.js` to match its filename (for example `PRASHANT_ROSHAN_RESUME.pdf`). The hero **Download Resume** button uses that path after build.

---

## Changing the base path / homepage

GitHub **project** sites use a subpath: `https://user.github.io/<repo>/`. This project defaults to repo name **`portfolio-website`**.

| Goal | What to change |
|------|----------------|
| Repo name / subpath | In **`vite.config.js`**, set `base` to `'/<your-repo-name>/'` (trailing slash). |
| User/org site (`username.github.io` with no subpath) | Set `base: '/'` in **`vite.config.js`**. |
| Package metadata | Update **`homepage`** in **`package.json`** to match the real URL. |

After any `base` change, rebuild (`npm run build`) and redeploy.

---

## Project structure

- `src/data/portfolioData.js` — Name, copy, skills, jobs, projects, contact, resume filename.
- `src/components/` — Sections and layout pieces.
- `src/hooks/` — Active section observer, hero typewriter.
- `src/styles/global.css` — Theme, glass panels, motion (respects `prefers-reduced-motion`).
- `public/` — Static assets (favicon, resume PDF).

## License

Private / personal use—adjust as you like for your own portfolio.
