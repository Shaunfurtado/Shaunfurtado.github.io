# Shaun Furtado · Portfolio

[Portfolio](https://shaunfurtado.is-a.dev/) built with Astro, TypeScript and MDX. The homepage combines a short bio, selected projects and two featured essays. The theme switch remembers the reader’s preference. Motion follows the device’s reduced-motion setting.

## Development

Use Node.js 22.12 or newer.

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

The form sends a name, reply address and message to the write-only Cloudflare Worker in `contact-worker/`. Messages appear in the private Workers KV namespace `shaun-portfolio-inbox` under `message:` keys. The Worker does not forward email. No inbox credentials are sent to the browser.

The site uses the deployed Worker by default, including on port 4321 during development. To use local storage instead, run `wrangler dev --local --config contact-worker/wrangler.jsonc` and set `PUBLIC_CONTACT_ENDPOINT=http://127.0.0.1:8787/submit` in `.env.local` before starting Astro. The automated tests use an in-memory inbox.

## Deployment

GitHub Pages builds `main` via `.github/workflows/deploy-astro.yml`. The contact Worker is deployed separately. The original Next.js portfolio is preserved on `v1` and the previous Astro site on `v2`.
