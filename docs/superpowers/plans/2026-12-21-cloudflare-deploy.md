# Cloudflare Workers Static Assets Deployment Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Vercel deployment in `therama.dev` with Cloudflare Workers Static Assets and a GitHub Actions deployment pipeline.

**Architecture:** Next.js 16 continues to export static files to `out/` (`output: 'export'`). A new `wrangler.jsonc` configures Cloudflare Workers Static Assets to serve `./out` with `404-page` handling and observability enabled, and `.github/workflows/deploy.yml` builds and deploys via `cloudflare/wrangler-action@v3`.

**Tech Stack:** Next.js 16.4.6 (static export), Cloudflare Workers Static Assets, Wrangler, GitHub Actions (`cloudflare/wrangler-action@v3`).

**Spec:** `docs/superpowers/specs/2026-12-21-cloudflare-deploy-design.md`

## Global Constraints

- Keep `next.config.js` (`output: 'export'`) and application code unchanged.
- Worker name: `therama-dev`.
- Compatibility date: `2026-12-21`.
- Enable `observability.enabled: true` and `observability.traces.enabled: true`.
- GitHub Actions triggers remain `push` on `master` and `workflow_dispatch`, using Node 22.
- Use `secrets.CLOUDFLARE_API_TOKEN` and `secrets.CLOUDFLARE_ACCOUNT_ID` in CI; never hardcode credentials.

## Review Focus

- `out/` directory missing if `npm run build` is skipped or fails before Wrangler runs — CI must run `npm ci` and `npm run build` before `wrangler-action`.
- Unknown routes returning 200 or SPA fallback instead of 404 — `not_found_handling` must be `"404-page"`, not `"single-page-application"`.
- Invalid JSONC or YAML syntax breaking CI on push — validate both `wrangler.jsonc` and `.github/workflows/deploy.yml` locally before committing.
- Local `.wrangler/` state accidentally committed — `.gitignore` must ignore `.wrangler/`.

---

### Task 1: Add Cloudflare Workers configuration and update `.gitignore`

**Files:**
- Create: `wrangler.jsonc`
- Modify: `.gitignore:34-35`

**Interfaces:**
- Produces: `wrangler.jsonc` at repo root with `name: "therama-dev"` and `assets.directory: "./out"`, consumed by `cloudflare/wrangler-action@v3` in Task 2.

- [ ] **Step 1: Create `wrangler.jsonc` at the repository root**

Write `/Users/ramu/Documents/GitHub/therama.dev/wrangler.jsonc` with:
- `"$schema": "node_modules/wrangler/config-schema.json"`
- `"name": "therama-dev"`
- `"compatibility_date": "2026-12-21"`
- `"assets": { "directory": "./out", "not_found_handling": "404-page" }`
- `"observability": { "enabled": true, "traces": { "enabled": true } }`

- [ ] **Step 2: Add `.wrangler/` to `.gitignore`**

Append `# cloudflare\n.wrangler/` after `.vercel` at lines 34-35 of `.gitignore`.

- [ ] **Step 3: Build static export and validate `wrangler.jsonc`**

Run: `npm run build && npx --yes wrangler deploy --dry-run`
Expected: `next build` exits 0 producing `out/`, and `wrangler deploy --dry-run` parses `wrangler.jsonc` without config errors (note: if unauthenticated locally, dry-run or `node -e` JSONC strip + `JSON.parse` confirms valid config structure).

- [ ] **Step 4: Commit**

```bash
git add wrangler.jsonc .gitignore
git commit -m "chore: add Cloudflare Workers Static Assets config"
```

---

### Task 2: Replace Vercel with Cloudflare in GitHub Actions workflow

**Files:**
- Modify: `.github/workflows/deploy.yml:1-42`

**Interfaces:**
- Consumes: `wrangler.jsonc` from Task 1 and `npm run build` output (`out/`).

- [ ] **Step 1: Update `.github/workflows/deploy.yml`**

Replace the Vercel workflow with:
- `name: Cloudflare Workers Deployment`
- `on`: `push` (`branches: [master]`) and `workflow_dispatch`
- `jobs.deploy` on `ubuntu-latest`:
  - `actions/checkout@v4`
  - `actions/setup-node@v4` (`node-version: 22`, `cache: 'npm'`)
  - `npm ci`
  - `npm run build`
  - `cloudflare/wrangler-action@v3` with `apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}` and `accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}`

- [ ] **Step 2: Validate workflow YAML syntax**

Run: `python3 -c "import yaml; yaml.safe_load(open('.github/workflows/deploy.yml'))"`
Expected: Exits 0 with no YAML parse errors.

- [ ] **Step 3: Commit**

```bash
git add .github/workflows/deploy.yml
git commit -m "ci: deploy static export to Cloudflare Workers"
```
