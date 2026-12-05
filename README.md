# Transform Personal Training

Website for Transform Personal Training, the studio at 2900 N Broadway St, Chicago, IL 60657.

The live site is [https://transformpersonaltraining.com](https://transformpersonaltraining.com).

This repository is that site. It is an Astro static site. Hostinger serves the committed `dist/` folder from the `main` branch. A push to `main` updates the live site. Hostinger does not build the project.

## Docs to use

- [DEPLOYMENT_INSTRUCTIONS.md](DEPLOYMENT_INSTRUCTIONS.md) — how a change gets onto the live site
- [AGENTS.md](AGENTS.md) — rules for editing this repository
- [docs/HANDOFF_GUIDE.md](docs/HANDOFF_GUIDE.md) — short owner's manual

Older planning notes in this repository are history from before launch. They are not instructions for the current site.

## Stack

- Astro 4
- Tailwind CSS 3
- HighLevel form embeds
- Sitemap written by `scripts/generate-sitemap.js` after each build

## Commands

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # writes dist/ and dist/sitemap.xml
npm run preview  # serves the built site
```

The pre-commit hook runs the production build and stages `dist/`. Do not skip that hook. Do not push to `main` unless the live site should change.

## Layout

- `src/pages/` — one file per page
- `src/content/blog/` — blog posts
- `src/components/` — shared layout, cards, and HighLevel embeds
- `public/` — images, CSS, and icons. The build copies these into `dist/`
- `dist/` — the built site Hostinger serves. It is committed on purpose.
