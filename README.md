# Shaojian Liang — personal site

A minimal personal site built with Next.js and exported as a static site for GitHub Pages. The landing page is a neon terminal typing animation.

## Get started

Install Node.js 20.9 or newer, then run:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Make it yours

The typed message and typing speed live in [`app/components/Terminal.tsx`](app/components/Terminal.tsx). The neon styling is in [`app/globals.css`](app/globals.css) under "Neon terminal landing page". The animation respects the user's reduced-motion preference.

## Project structure

```text
app/
  components/Terminal.tsx    Terminal typing animation (client component)
  page.tsx                   Landing page and metadata
  layout.tsx                 Root HTML layout
  globals.css                Shared and terminal styles
  activities_selection/      Existing secondary page
  lib/routes.ts              Registry for application routes
public/                      Static assets
.github/workflows/nextjs.yml GitHub Pages deployment workflow
```

## Build and deploy

Run `npm run lint` and `npm run build` to validate the site. The build creates a static export in `out/`; the included GitHub Actions workflow deploys it to GitHub Pages when changes are pushed to `main`.

[`next.config.ts`](next.config.ts) sets the production base path to `/my-site` for this GitHub Pages project site; local development uses the root path. If your GitHub Pages URL uses a different repository name, update `basePath` there before deploying. For a user or organization site served at the domain root, set it to an empty string.
