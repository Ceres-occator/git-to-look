# CLAUDE.md — Git to Look (`git-to-look`) Agent Rules

> **Source of Truth:** Always read `PROJECT_BLUEPRINT.md` for full schemas, the Health Score formula, and the phased task checklist before starting work.

## 1. Project Overview & Stack

**Git to Look** (`git-to-look`) is a **\$0-expense, static-first curated niche directory** of low-resource, actively maintained open-source alternatives to paid SaaS tools.

* **Tagline:** *"Lightweight open-source alternatives you can actually run."*

* **Framework:** Astro (static output) + TypeScript (strict) + Tailwind CSS + `@astrojs/sitemap`

* **Interactive Search:** MiniSearch (client-side via build-time `public/search-index.json`)

* **Data Pipeline:** GitHub Actions (daily cron) + GitHub GraphQL API + Zod validation

* **Hosting:** Cloudflare Workers Static Assets (`wrangler.jsonc`, worker name: `git-to-look`)

## 2. Standard Commands

* `npm run dev` — Start local Astro dev server

* `npm run validate:data` — Validate all `data/tools/*.json` and `data/paid-tools.json` against Zod schemas

* `npm run sync:github` — Fetch live GitHub GraphQL metrics and regenerate `src/data/catalog.json`

* `npm run build:search` — Generate compressed `public/search-index.json` for MiniSearch

* `npx astro check` — Run TypeScript and Astro template type-checking

* `npm run build` — Full production static build to `./dist`

## 3. Non-Negotiable Guardrails

1. **Zero Runtime GitHub API Calls:** NEVER call `api.github.com` from browser/client-side code. All GitHub data must be pre-fetched at CI time into `src/data/catalog.json`.

2. **Strictly \$0 Architecture:** Do not introduce paid services, runtime databases, or server-side compute. Keep all pages statically generated.

3. **Single Source of Truth for Types:** Import all TypeScript interfaces and Zod schemas exclusively from `src/types/catalog.ts`. Never duplicate types across scripts or components.

4. **Centralized Config & Monetization:** All site metadata (`Git to Look`, URLs), Railway/DigitalOcean affiliate links, and Polar.sh checkout URLs must live in `src/config/site.ts`. Never hardcode external referral or payment URLs inside components.

5. **Resilient Syncing:** In `scripts/sync-github.ts`, batch GraphQL queries and preserve previous `auto_synced` metrics if an individual repository fetch fails.

6. **Never Edit Generated Files Manually:** `src/data/catalog.json` and `public/search-index.json` are auto-generated. Edit source files in `data/tools/` and `data/paid-tools.json` instead.

## 4. Multi-Agent Coordination (Claude Code + Antigravity)

* **Claude Code owns:** Scaffolding (`git-to-look`), `src/types/catalog.ts`, `src/config/site.ts`, `scripts/*`, `.github/workflows/*`, `wrangler.jsonc`, and build/type verification.

* **Antigravity owns:** Tailwind theme tokens, `src/layouts/*`, `src/components/*`, `src/pages/*`, interactive filtering UI, and `data/tools/*` seed content.

* **Commit Style:** Keep commits small and scoped (e.g., `feat(pipeline): ...`, `feat(ui): ...`, `data(tools): ...`). Update checkboxes in `PROJECT_BLUEPRINT.md` as phases complete.

## 5. UI & SEO Conventions

* **Design System:** Modern Minimalist—crisp 1px borders, high contrast, generous whitespace. No heavy gradients, no cluttered ad banners.

* **Theming:** First-class Light Mode and Dark Mode with system detection, persistent toggle, and inline `<head>` script to prevent flash of unstyled theme (FOUC). Meet WCAG AA contrast in both modes.

* **Programmatic SEO:** Every `/alternatives/[slug]` and `/tool/[slug]` page must include unique `<title>` (ending with `| Git to Look`), `<meta name="description">`, canonical URL, and Open Graph tags.

## 6. Verification Before Completing Any Task

Before finishing a change, run and confirm:

1. `npm run validate:data` exits `0` (required whenever `data/` is touched).

2. `npx astro check` passes with zero errors.

3. `npm run build` succeeds cleanly.