# Shaojian Liang — personal site

A minimal personal site built with Next.js and exported as a static site for GitHub Pages. The home page shows a hero name over a dim neon terminal typing animation, with header navigation to Research, Employment, and Projects placeholder pages.

## Get started

Install Node.js 20.9 or newer, then run:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Make it yours

The typed message and typing speed live in [`app/components/Terminal.tsx`](app/components/Terminal.tsx). The Pip-Boy styling is in [`app/globals.css`](app/globals.css). The animations respect the user's reduced-motion preference.

To change the profile picture, replace the image import in [`app/(site)/page.tsx`](<app/(site)/page.tsx>) (or overwrite the current file in `public/`). The picture renders inside [`app/components/ProfileFrame.tsx`](app/components/ProfileFrame.tsx), which keeps a fixed frame size and scales any image to fit, whatever its aspect ratio. The education/work list is the `organizations` array in the same page file.

## Project structure

```text
app/
  (site)/                    Route group sharing the site header
    layout.tsx               Header + page content
    page.tsx                 Home: hero over the typing background
    research/page.tsx        Research placeholder
    employment/page.tsx      Employment placeholder
    projects/page.tsx        Projects placeholder
  components/
    SiteHeader.tsx           Top navigation (Research, Employment, Projects)
    Terminal.tsx             Terminal typing animation (client component)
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
