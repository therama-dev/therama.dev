# Cloudflare Workers Static Assets Deployment Design

**Date:** 2026-12-21
**Scope:** Small change — replace Vercel deployment with Cloudflare Workers Static Assets via GitHub Actions.

## Intent & Why
`therama.dev` is a static Next.js 16 site (`output: 'export'` to `out/`). Vercel's Hobby plan limit is blocking deployments, so we are migrating production hosting and CI/CD to Cloudflare Workers Static Assets.

## Goals & Non-Goals
- **Goals:**
  - Serve the Next.js static export (`out/`) from Cloudflare Workers Static Assets.
  - Replace the Vercel deployment in `.github/workflows/deploy.yml` with a Cloudflare Workers deployment on pushes to `master` and manual `workflow_dispatch`.
  - Keep `next.config.js` static export intact with zero application code changes.
- **Non-Goals:**
  - Migrating to SSR/dynamic Workers (`vinext` or OpenNext) — not needed for a static export.
  - Keeping the Vercel deployment active.

## Approaches Considered
1. **Cloudflare Workers Static Assets (Chosen):** Add `wrangler.jsonc` with `assets.directory: "./out"` and deploy via `cloudflare/wrangler-action@v3` in GitHub Actions. Works for public or private repos, zero framework rewrites, unlimited static requests on the Free plan, and supports custom domains/headers later.
2. **GitHub Pages (Rejected):** Free only for public repos, lacks custom headers/redirects and server extensibility.

## Design
- **`wrangler.jsonc`:**
  - `name`: `"therama-dev"`
  - `compatibility_date`: `"2026-12-21"`
  - `assets`: `{ "directory": "./out", "not_found_handling": "404-page" }`
  - `observability`: `{ "enabled": true, "traces": { "enabled": true } }`
  - Custom domain (`therama.dev`) can be attached in the Cloudflare Dashboard (Workers & Pages -> Settings -> Domains & Routes) or added to `routes` once DNS is on Cloudflare.
- **`.github/workflows/deploy.yml`:**
  - Rename workflow to `Cloudflare Workers Deployment`.
  - Keep triggers (`push` to `master`, `workflow_dispatch`), Node 22, `npm ci`, and `npm run build`.
  - Replace `amondnet/vercel-action@v25` with `cloudflare/wrangler-action@v3` using `secrets.CLOUDFLARE_API_TOKEN` and `secrets.CLOUDFLARE_ACCOUNT_ID`.
- **`.gitignore`:** Ensure `.wrangler/` is ignored for local Wrangler runs.
- **Verification:** Run `npm run build` locally to confirm `out/` builds cleanly, and validate `wrangler.jsonc` syntax/config.

## Builder Calls
- Using `not_found_handling: "404-page"` for Next.js static export rather than `"single-page-application"` so `/about`, `/privacy`, and `/terms` resolve to their exported HTML pages and unknown routes return 404.
- Enabling `observability.enabled` and `observability.traces.enabled` per Cloudflare Workers production defaults.
