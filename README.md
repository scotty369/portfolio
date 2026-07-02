# Scott Townsend — Portfolio

A single-page portfolio built with React, Vite, and Tailwind CSS v4, styled around a
blueprint / technical-drawing concept: sheet numbers, title blocks, dimension-line
timelines, and spec-sheet project cards.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Outputs to `dist/`.

## Deploying to Netlify

**Option A — drag and drop (fastest):**
1. Run `npm run build`.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag the `dist/` folder onto the page. Done — you'll get a live URL immediately.

**Option B — connect the Git repo (recommended for ongoing updates):**
1. Push this project to a GitHub repo.
2. In Netlify: **Add new site → Import an existing project** → pick the repo.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Netlify will auto-deploy on every push to your main branch.

## Updating content

- **Experience / stats** — `src/components/Experience.jsx`
- **Projects** — `src/components/Projects.jsx` (two arrays: `fullStack` and `dataEng`)
- **Skills** — `src/components/Skills.jsx`
- **Resume file** — replace `public/Townsend_S_Resume.pdf` (keep the same filename, or
  update the link in `Hero.jsx` and `Footer.jsx` if you rename it)
- **Profile photo** — replace `src/assets/profile.jpg`
- **Colors / fonts** — design tokens live in `src/index.css` under `@theme`
