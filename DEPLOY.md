# Deploying this site

Vercel has no "upload a zip" page in its dashboard — the two ways in are the
CLI and a Git import. The CLI is the one that needs no GitHub account: it
uploads this folder straight to Vercel.

## Fastest route (no GitHub)

Unzip, then from inside the folder:

```bash
npm install
npm run deploy
```

The first run asks a few questions. Press Enter for all of them:

| Prompt | Answer |
| --- | --- |
| Set up and deploy? | **Y** |
| Which scope? | your account (Enter) |
| Link to existing project? | **N** |
| Project name? | Enter |
| In which directory is your code? | Enter (`./`) |
| Want to modify these settings? | **N** |

It prints a URL when it finishes. That's your live site.

The very first time, it opens a browser to log in — a free account is enough.

To publish changes later, run `npm run deploy` again.

## Before you deploy

Two files only you can add:

- `public/parthiban.jpg` — your portrait, for the About section
- `public/design/*.jpg` — your design work, for the gallery (see the note
  inside that folder for filenames)

Both are optional. Anything missing shows a designed placeholder rather than
breaking, so you can deploy now and add them later.

## From GitHub instead

Push this folder to a repository, then on vercel.com choose **Add New →
Project**, import it, and deploy without changing any settings. `vercel.json`
already pins the framework, build command and output directory.

## Don't set VITE_BASE

That variable exists only for GitHub Pages project sites, which serve from
`/<repo-name>/`. Vercel serves from the domain root; setting it there would
break every asset path.

## Checking it locally first

```bash
npm run build
npm run preview
```

Use this rather than `npm run dev` to judge animation — the opening curtain
behaves differently under the dev server's React StrictMode and hot reload.
