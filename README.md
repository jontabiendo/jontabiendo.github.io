# jontabiendo.github.io

[![Deploy to GitHub Pages](https://github.com/jontabiendo/jontabiendo.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/jontabiendo/jontabiendo.github.io/actions/workflows/deploy.yml)

My portfolio site, built with [Astro](https://astro.build/) in a retro "Pixel Quest" look.

**Live:** [jontabiendo.github.io](https://jontabiendo.github.io/)

## Quick start (one command)

```sh
npm install && npm run dev    # http://localhost:4321
```

`npm run build` writes the static site to `dist/`.

## Architecture

```mermaid
flowchart LR
    MD[("src/content/projects/*.md<br/>one file per project")] --> A["Astro build<br/>pages, layouts, components"]
    TL[("src/data/timeline.ts")] --> A
    A --> HTML["Static HTML + CSS<br/>no client framework"]
    HTML --> GA["GitHub Actions<br/>build + deploy on push to main"]
    GA --> GP(["GitHub Pages"])
    GP -.->|"one script tag"| PG["portfolio-guide<br/>chat + fox, its own repo"]
```

Featured projects (`featured: true`) get a case study page at `/work/<file name>/` from
`CaseStudyLayout.astro`; the rest show as cards on the Work page.

## Trade-offs

| I chose | Instead of | Why | What it costs |
|---|---|---|---|
| Astro, rendered to static HTML | The plain HTML template the site used before, or a React single-page app | Pages ship with no framework JavaScript, load fast, and still share layouts and components | A build step and Node to edit the site |
| A Markdown file per project, with a typed schema | Projects written straight into the HTML | Adding a project means adding one file; the schema catches a missing field at build time | The schema has to grow with new fields |
| GitHub Pages, deployed by GitHub Actions | Netlify or Vercel | Free, and the site lives next to its code | No server-side features and no preview deploys for branches |
| A custom "Pixel Quest" theme | Another template | The site looks like mine and matches my game work | All the CSS is mine to maintain |
| The chat guide loaded from its own repo | Building the chat into this site | The site stays fully static, and the chat deploys on its own schedule | The two repos have to agree on section ids |

## Where things live

- `src/content/projects/` – one Markdown file per project. Featured projects (`featured: true`) get their own case study page at `/work/<file name>/`.
- `src/data/timeline.ts` – the stops on the About page timeline.
- `src/pages/` – the pages: home, work, about, resume, contact and 404.
- `src/components/` and `src/layouts/` – the building blocks and page frames.
- `src/styles/theme.css` – colors, fonts and shared styles.
- `public/` – images, the resume PDF and the favicon, served as they are.

## Publishing

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`.
It only works once the repository's **Settings → Pages → Source** is set to **GitHub Actions**.
