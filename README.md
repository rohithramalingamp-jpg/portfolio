# Parthiban R — Portfolio

A premium personal portfolio for Parthiban R — Web Developer, UI/UX Designer,
and Graphic Designer.

Built with React 19, TypeScript, Tailwind CSS v4, GSAP, and Framer Motion.

## Getting started

```bash
npm install
npm run dev      # start the dev server at http://localhost:5173
npm run build    # type-check and build for production into dist/
npm run preview  # preview the production build
npm run lint     # oxlint
```

## Content is data-driven

All resume content — personal info, projects, experience, skills, education,
certifications, achievements — lives in one file:

```
src/data/resume.ts
```

Every component reads from it, so editing that file updates the whole site.
Nothing is hardcoded into the sections.

Fields that aren't available yet are set to `null` and render as designed
placeholders rather than invented data. Fill them in as they become real.

### Adding the portrait

Drop the photo into `public/` and name it `parthiban.jpg`:

```
public/parthiban.jpg
```

That's the whole change — `personal.photo` in `src/data/resume.ts` already
points at it. Until the file exists, the About section shows a placeholder
frame instead of a broken image. To use a different filename or turn the
photo off entirely, edit `personal.photo` (set it to `null` to hide).

### Design portfolio images

Drop the artwork into `public/design/` using these names:

```
public/design/ui-ux.jpg
public/design/web-interfaces.jpg
public/design/posters.jpg
public/design/social-media.jpg
public/design/infographics.jpg
public/design/branding.jpg
public/design/promotional.jpg
```

No code change needed — each tile picks up its file automatically. As with the
portrait, the extension is flexible: `.png`, `.jpeg`, `.webp` and `.avif` work
too, whatever the name above says.

Tiles are 4:3 and the image is cropped to fill, so landscape artwork sits best.
Roughly 1200x900 is plenty. Any tile without a file keeps its placeholder, so
the gallery can be filled in one piece at a time.

To change the tiles themselves — different categories, more or fewer — edit
`designCategories` in `src/data/resume.ts`.

## Publishing to GitHub Pages

The repo ships with a workflow at `.github/workflows/deploy.yml` that builds
and publishes on every push to `main`. One-time setup:

1. Push this project to a GitHub repository.
2. In the repo, go to **Settings → Pages**.
3. Under **Source**, choose **GitHub Actions**.

That's it. The next push to `main` publishes the site, and the URL appears in
the **Actions** tab under the deploy run.

A GitHub Pages project site is served from `/<repo-name>/` rather than the
domain root, so the build needs to know that prefix. The workflow passes it
automatically via `VITE_BASE`; local development and host platforms that serve
from the root (Vercel, Netlify) need no configuration.

## Deploying to Vercel

`vercel.json` pins the framework, build command and output directory, so
there is nothing to configure in the dashboard. Two ways in:

**From the folder, no GitHub needed.** Unzip, then from inside the folder:

```bash
npm install -g vercel
vercel login
vercel          # preview deployment, answer the prompts with the defaults
vercel --prod   # promote it to the production URL
```

The first `vercel` run asks a few questions — scope, link to an existing
project, project name. Accepting every default is correct here; the settings
it would otherwise ask about are already in `vercel.json`.

**From GitHub.** Push the repo, then on vercel.com choose **Add New →
Project**, import it, and deploy without changing any settings.

Vercel serves from the domain root, so no base path is needed — unlike
GitHub Pages, which needs the `VITE_BASE` prefix described above. Do not set
`VITE_BASE` in Vercel's environment variables; leaving it unset is correct.

## Deploying to Netlify

Import the repository and accept the detected defaults — build command
`npm run build`, publish directory `dist`. Netlify also serves from the
domain root, so no base path is required.

## Stack

- **Vite** + **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`) with design tokens in `src/index.css`
- **GSAP** (ScrollTrigger, SplitText, ScrambleText) for scroll choreography and
  text reveals
- **Framer Motion** for hover and tap micro-interactions
- **Phosphor Icons** for all iconography
- Fonts: Space Grotesk (display), DM Sans (body), JetBrains Mono (labels)

Respects `prefers-reduced-motion`, supports light and dark mode, and is
responsive from 375px up.
