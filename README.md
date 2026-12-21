# Shaun Furtado · Portfolio

[Portfolio](https://shaunfurtado.is-a.dev/) built with Astro, TypeScript and MDX. The homepage combines a short bio, selected projects and two featured essays. The theme switch remembers the reader’s preference. Motion follows the device’s reduced-motion setting.

## Development

Use Node.js 24 to match the GitHub Pages build. Astro requires at least Node.js 22.23.4.

```sh
npm ci
npm run dev
npm run check
npm test
npm run build
```

Project descriptions and case studies live in `src/work.ts`. The Myuki disconnect demo runs entirely in the browser with synthetic data.

Essays live in `src/content/blog/`. The archive lists non-drafts when their `publishAt` date (or `pubDate` if omitted) has passed at build time. Existing direct article URLs stay available unless explicitly gated by `publishAt` or `draft`. Rebuild after a scheduled date to refresh the static lists.

## Contact

The write-only Worker in `contact-worker/` forwards submissions through a Cloudflare service binding to [Forms](https://github.com/Shaunfurtado/Forms). Forms validates the fields, saves each message in the private inbox, and forwards the name, reply address and message to Discord. The public contact Worker has no inbox or webhook credentials.

The default endpoint uses the live service, including on port 4321 during development. For a local test, start the Forms Worker locally, run `wrangler dev --local --port 8789 --config contact-worker/wrangler.jsonc` in this repository and set `PUBLIC_CONTACT_ENDPOINT=http://127.0.0.1:8789/submit` in `.env.local` before starting Astro. Automated tests mock the service binding. Validation and delivery tests live in the Forms project.

## Deployment

GitHub Pages builds `main` via `.github/workflows/deploy-astro.yml`. The contact Worker is deployed separately. The original Next.js portfolio is preserved on `v1` and the previous Astro site on `v2`.

The shared layout loads Google Analytics 4 only on the production origin configured in `astro.config.mjs`. Local development and previews skip tracking. The build keeps both `/sitemap-index.xml` and the former `/sitemap.xml` address available to crawlers.
