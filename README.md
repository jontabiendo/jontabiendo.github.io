# jontabiendo.github.io

My portfolio site, built with [Astro](https://astro.build/) in a retro "Pixel Quest" look.

## Run it on your computer

```sh
npm install
npm run dev
```

Then open http://localhost:4321.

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
