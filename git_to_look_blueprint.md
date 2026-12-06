# Project Blueprint: Git to Look (`git-to-look`)

> **Agent Handoff Specification (Antigravity + Claude Code)**
> This document is the single source of truth for building, deploying, and monetizing **Git to Look**—a **\$0-expense curated niche directory** of lightweight, actively maintained open-source alternatives to paid SaaS and developer tools.

## 1. Executive Summary & Core Differentiator

### Brand Identity

* **Project Name:** Git to Look
* **Repo / Package Slug:** `git-to-look`
* **Tagline:** *"Lightweight open-source alternatives you can actually run."*
* **Target Custom Domain (Post-Revenue):** `gittolook.dev` (initially hosted on a free Cloudflare Workers/Pages subdomain)

### Product Concept

A fast, minimalist web directory that helps developers, homelabbers, and students replace expensive SaaS subscriptions with **verified, low-resource open-source GitHub repositories**.

### Why This Wins (Against Generic GitHub Search & Large Directories)

Broad directories (e.g., OpenAlternative, OpenSourceAlternative.to) already dominate generic searches. **Git to Look** wins by owning a high-intent, underserved angle that large directories ignore:

1. **Verified Hardware Footprints:** Every listing specifies actual idle RAM usage (`min_ram_mb`), allowing users to filter by strict limits (under 256MB, under 512MB, under 1GB).

2. **Deployment Readiness:** Explicit flags for working `docker-compose.yml` availability and verified `$0` free-tier hosting compatibility (Cloudflare, Supabase, Railway, Render).

3. **Anti-Abandonware Health Score:** Replaces misleading legacy GitHub star counts with a transparent, daily-synced liveliness score based on commit recency, release cadence, and issue-close velocity.

4. **License Clarity:** Clear visual separation between permissive licenses (`MIT`, `Apache-2.0`, `BSD`) and copyleft licenses (`AGPL-3.0`, `GPL-3.0`).

### Hard Financial Constraint

* **Upfront & Recurring Cost:** Strictly **\$0/month** across hosting, CI/CD, search, analytics, and payment infrastructure until revenue funds `gittolook.dev` (\~\$10-$12/year via Cloudflare Registrar).

## 2. Strictly-\$0 Production Architecture

All pages must be **static-first** so traffic spikes never trigger server bills or GitHub API rate-limit errors.

| Layer | Technology | Cost / Free-Tier Justification | 
| ----- | ----- | ----- | 
| **Framework** | **Astro** (Static Output) + **Tailwind CSS** | Ships zero client JS by default; uses lightweight interactive islands (Preact/React or Vanilla TS) only for search/filtering. Optimal Core Web Vitals for static directories under 2,000 pages. | 
| **Hosting** | **Cloudflare Workers Static Assets** | Unlimited free static requests and bandwidth, up to 20,000 static assets, commercial use explicitly permitted on the free tier. | 
| **Data Sync Pipeline** | **GitHub Actions** (Public Repository) | Free standard runners on public repos. Daily cron job fetches GitHub GraphQL metadata using built-in `GITHUB_TOKEN` (1,000 req/hr per repo), avoiding user-facing API calls. | 
| **Client-Side Search** | **MiniSearch** | Builds a tiny compressed static JSON index at build time for instant, typo-tolerant fuzzy search directly in the browser with zero database overhead. | 
| **SEO & Analytics** | `@astrojs/sitemap` + **Cloudflare Web Analytics** | Automatic XML sitemap generation and privacy-first, cookieless analytics at \$0. | 
| **Community Submissions** | **GitHub Issue Forms** (`.github/ISSUE_TEMPLATE/`) | Zero-backend submission intake that feeds directly into PR curation. | 
| **Monetization** | **Railway Affiliates**, **DigitalOcean Affiliates**, **Polar.sh** | Zero monthly fees. Railway (15% recurring for 12 months), DigitalOcean (10% recurring for 12 months), Polar.sh (Merchant of Record, 5% + \$0.50 per sale on free Starter tier; handles featured listings & sponsorships). | 

## 3. Multi-Agent Collaboration Protocol (Antigravity + Claude Code)

To prevent merge conflicts and duplicated effort when working in the same local codebase, both agents must adhere to these boundaries:

### Recommended Role Split

* **Claude Code (Terminal / Architecture / Pipeline / Verification):**

  * Project initialization (`git-to-look`), package configuration, TypeScript strict contracts (`src/types/`).

  * Data sync pipeline (`scripts/sync-github.ts`), Health Score computation, and `.github/workflows/sync-catalog.yml`.

  * Build-time search indexing (`scripts/build-search-index.ts`), `wrangler.jsonc`, and automated validation (`astro check`, `npm run build`, schema validation).

* **Antigravity (UI / Visual Polish / Pages / Content Scaffolding):**

  * Design system tokens, Tailwind theme configuration, and Modern Minimalist light/dark UI components (`src/components/`).

  * Programmatic SEO layouts and page templates (`src/pages/`).

  * Interactive client-side filter bar, copy-to-clipboard `docker-compose.yml` code blocks, and curated seed entries (`data/tools/`, `data/paid-tools.json`).

### Shared Engineering Guardrails

1. **Single Source of Truth for Types:** Never duplicate interfaces. All scripts and Astro components must import from `src/types/catalog.ts`.

2. **Zero Runtime GitHub Calls:** Never call `api.github.com` from client-side browser code. All GitHub data must be pre-fetched at CI time into `src/data/catalog.json`.

3. **Strict Schema Validation:** Run a Zod validation script against all `data/tools/*.json` and `data/paid-tools.json` files before every build. Fail fast on malformed entries.

4. **Centralized Config:** All site metadata, affiliate referral codes, Polar.sh checkout URLs, and GitHub repo links must live exclusively in `src/config/site.ts`. Never hardcode affiliate URLs inside components.

5. **Commit Hygiene:** Keep changes atomic per phase (e.g., `feat(pipeline): add graphql github sync`, `feat(ui): build ram and license filter bar`).

## 4. Target Repository Structure

```
git-to-look/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   └── submit-tool.yml          # Free community submission form
│   └── workflows/
│       └── sync-catalog.yml         # Daily cron to update GitHub metrics & commit
├── data/
│   ├── paid-tools.json              # Master list of paid SaaS targets (Notion, Twilio, etc.)
│   └── tools/                       # Curated human-vetted entries (one JSON per tool)
│       ├── umami.json
│       ├── pocketbase.json
│       ├── ntfy.json
│       └── ...
├── scripts/
│   ├── validate-data.ts             # Zod validator for data/tools/*.json
│   ├── sync-github.ts               # Queries GitHub GraphQL API + computes Health Score
│   └── build-search-index.ts        # Generates compressed public/search-index.json
├── public/
│   ├── robots.txt
│   └── og-default.png
├── src/
│   ├── config/
│   │   └── site.ts                  # Site name, URL, Polar.sh & affiliate referral URLs
│   ├── data/
│   │   └── catalog.json             # AUTO-GENERATED by sync-github.ts (committed to repo)
│   ├── types/
│   │   └── catalog.ts               # Shared TypeScript + Zod schemas
│   ├── styles/
│   │   └── global.css               # Tailwind v4 + light/dark semantic tokens
│   ├── layouts/
│   │   └── BaseLayout.astro         # SEO meta tags, Open Graph, dark mode toggle, header/footer
│   ├── components/
│   │   ├── SearchAndFilter.tsx      # Interactive island (MiniSearch + RAM/License/Docker filters)
│   │   ├── ToolCard.astro           # Minimalist directory card with health badge & RAM pill
│   │   ├── HealthBreakdown.astro    # Visual breakdown of commit/release/issue metrics
│   │   ├── DockerSnippet.astro      # Copyable docker-compose.yml block
│   │   ├── DeployCtaCard.astro      # Contextual Railway / DigitalOcean affiliate card
│   │   └── SponsorSlot.astro        # Subtle top-of-grid Polar.sh sponsorship card
│   └── pages/
│       ├── index.astro              # Directory index with live client-side filtering
│       ├── alternatives/
│       │   └── [slug].astro         # Programmatic SEO pages (/alternatives/notion)
│       ├── tool/
│       │   └── [slug].astro         # Tool detail page (/tool/umami)
│       ├── submit.astro             # Free GitHub Issue submission + Polar.sh fast-track/featured
│       └── about.astro              # Methodology (how RAM & Health Score are measured)
├── astro.config.mjs                 # Static output + @astrojs/sitemap + Tailwind
├── wrangler.jsonc                   # Cloudflare Workers Static Assets configuration
├── package.json
├── CLAUDE.md                        # Agent rules & conventions
└── PROJECT_BLUEPRINT.md             # This file
```

## 5. Data Contracts & Schemas

### 5.1 Curated Tool Entry (`data/tools/[slug].json`)

Human-curated fields that differentiate the directory.

```json
{
  "slug": "umami",
  "name": "Umami",
  "tagline": "Simple, fast, privacy-focused web analytics alternative to Google Analytics.",
  "repo": "umami-software/umami",
  "website": "https://umami.is",
  "replaces": ["google-analytics", "plausible", "mixpanel"],
  "category": "Analytics",
  "license": "MIT",
  "license_type": "permissive",
  "min_ram_mb": 256,
  "ram_notes": "Measured idle with PostgreSQL backend in Docker.",
  "has_docker_compose": true,
  "docker_compose_snippet": "services:\n  umami:\n    image: ghcr.io/umami-software/umami:postgresql-latest\n    ports:\n      - \"3000:3000\"\n    environment:\n      DATABASE_URL: postgresql://user:pass@db:5432/umami\n    restart: always",
  "free_tier_deploy": ["Cloudflare", "Supabase", "Railway"],
  "railway_template_slug": "umami",
  "is_featured": false,
  "verified_at": "2026-12-07"
}
```

### 5.2 Auto-Synced Enrichment (`src/data/catalog.json`)

`scripts/sync-github.ts` merges every file in `data/tools/*.json` with live GitHub GraphQL metadata:

```ts
export interface AutoSyncedMetrics {
  stars: number;
  forks: number;
  open_issues: number;
  closed_issues_90d: number;
  opened_issues_90d: number;
  last_commit_date: string;        // ISO-8601
  last_commit_days_ago: number;
  latest_release_tag: string | null;
  latest_release_days_ago: number | null;
  is_archived: boolean;
  default_branch: string;
  primary_language: string | null;
  health_score: number;            // 0 to 100
  health_status: "thriving" | "active" | "stale" | "archived";
  synced_at: string;               // ISO-8601
}
```

### 5.3 Paid SaaS Target Schema (`data/paid-tools.json`)

Drives the `/alternatives/[slug]` programmatic SEO pages.

```json
[
  {
    "slug": "google-analytics",
    "name": "Google Analytics",
    "category": "Analytics",
    "typical_pain_point": "Heavy client scripts, privacy compliance complexity, and opaque data sampling.",
    "meta_description": "Lightweight, self-hosted open-source alternatives to Google Analytics ranked by RAM usage, Docker readiness, and active GitHub maintenance."
  }
]
```

## 6. Transparent Health Score Algorithm

Implement this exact deterministic scoring model in `scripts/sync-github.ts` and document it publicly on `/about`:

* If `is_archived === true`, set `health_score = 0` and `health_status = "archived"`.

* Otherwise, compute a weighted 0–100 score across four signals:

$$
H = \text{round}\big(0.40 \cdot S_{\text{commit}} + 0.25 \cdot S_{\text{release}} + 0.20 \cdot S_{\text{issue}} + 0.15 \cdot S_{\text{traction}}\big)
$$

Where:

1. **Commit Recency (**$S_{\text{commit}}$**, 40% weight):**

   * $\le 14$ days ago: `100`

   * $15\text{–}30$ days: `85`

   * $31\text{–}90$ days: `65`

   * $91\text{–}180$ days: `35`

   * $181\text{–}365$ days: `15`

   * $> 365$ days: `0`

2. **Release Cadence (**$S_{\text{release}}$**, 25% weight):**

   * Latest release $\le 60$ days ago: `100`

   * $61\text{–}180$ days: `75`

   * $181\text{–}365$ days: `40`

   * No releases or $> 365$ days: `20` (if commits are within 30 days, floor at `50` to avoid penalizing rolling-release repos).

3. **Issue Resolution Ratio (**$S_{\text{issue}}$**, 20% weight):**

   * Let $R = \frac{\text{closed\_issues\_90d}}{\text{closed\_issues\_90d} + \text{opened\_issues\_90d}}$.

   * If denominator is $0$, default to `70`. Otherwise $S_{\text{issue}} = \min(100, \text{round}(R \times 115))$.

4. **Community Stability (**$S_{\text{traction}}$**, 15% weight):**

   * Logarithmic star curve: $S_{\text{traction}} = \min\big(100, \text{round}\big(\frac{\log_{10}(\max(10, \text{stars}))}{4.5} \times 100\big)\big)$.

**Status Thresholds:**

* `80–100`: `thriving` (Green badge)

* `55–79`: `active` (Blue/Teal badge)

* `1–54`: `stale` (Amber badge)

* `0`: `archived` (Red badge, automatically excluded from top defaults unless toggled)

## 7. Automated GitHub Actions Pipeline

Create `.github/workflows/sync-catalog.yml`:

* **Triggers:**

  * `schedule`: `cron: '0 3 * * *'` (Daily at 03:00 UTC)

  * `workflow_dispatch`: Manual trigger for on-demand refreshes

  * `push`: When `data/tools/**` or `data/paid-tools.json` changes on `main`

* **Permissions:** `contents: write`

* **Steps:**

  1. Checkout repository.

  2. Setup Node.js 22 with npm cache and run `npm ci`.

  3. Run `npm run validate:data` (Zod check).

  4. Run `npm run sync:github` using `GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}`.

     * Batch GraphQL queries (up to 20 repositories per query alias) to stay well under rate limits.

     * On individual repo fetch failure (e.g., transient 502), preserve previous `auto_synced` metrics from existing `catalog.json` rather than crashing the pipeline.

  5. Check `git diff --quiet src/data/catalog.json`; if changed, commit with `[skip ci]` omitted (or let Cloudflare Git integration trigger a fresh static deploy) using `github-actions[bot]`.

## 8. UI/UX & Design System Specification

### Visual Direction: Modern Minimalism

* **Aesthetic:** Clean, high-contrast typography, generous whitespace, crisp 1px borders (`border-neutral-200 dark:border-neutral-800`), subtle hover elevation. **No neumorphism, no heavy gradients, no cluttered ad banners.**

* **Navbar Wordmark:** Clean title case (`Git to Look`) or monospace CLI-style mark (`git-to-look`) with a subtle accent.

* **Theme Support:** First-class Light Mode and Dark Mode with system preference detection and persistent toggle (prevent flash of unstyled theme via inline script in `<head>`).

* **Loading & Interactivity:** Instant static SSR HTML render with clean skeleton placeholders if the search index JSON is still hydrating on slow mobile connections.

* **Mobile-First Layout:** Single-column cards on mobile, 2-column on tablet, 3-column on desktop; collapsible filter drawer on mobile screens.

### Required Page Templates

1. **Directory Index (`/`):**

   * Compact hero: Clear value prop (*"Lightweight open-source alternatives you can actually run."*) + live search input (powered by MiniSearch, searching `name`, `tagline`, `replaces`, `category`, `license`).

   * Horizontal Filter Bar:

     * **Max RAM:** `All`, `<= 128 MB`, `<= 256 MB`, `<= 512 MB`, `<= 1 GB`

     * **License:** `All`, `Permissive (MIT/Apache/BSD)`, `Copyleft (AGPL/GPL)`

     * **Docker Compose:** Toggle switch (`Docker Ready Only`)

     * **Category:** Pill selector

     * **Sort:** `Health Score (Default)`, `Lowest RAM`, `Most Stars`, `Recently Updated`

   * Subtle top-of-grid `SponsorSlot` card (clearly labeled `Sponsored` or `Sponsor this directory`).

   * Card grid displaying: Tool Name, Tagline (2-line clamp), Health Score badge, RAM badge (e.g., `256 MB RAM`), License badge, Docker icon, Star count, and `"Replaces: X, Y"` tags.

2. **Programmatic SEO Alternatives Page (`/alternatives/[slug]`):**

   * Targets queries like *"lightweight open source alternative to \[Paid Tool\]"*.

   * Auto-generated via `getStaticPaths()` from `data/paid-tools.json`.

   * Includes a side-by-side **Comparison Table** (Tool, Min RAM, License, Docker Ready, Health Score, Free-Tier Hosts) followed by full tool cards and internal links to related paid-tool comparisons.

3. **Tool Detail Page (`/tool/[slug]`):**

   * Breadcrumb navigation + Hero header with GitHub link, Website link, and Live Stats strip (Stars, Last Commit, Latest Release, License, Verified RAM).

   * **Health Score Breakdown** panel showing each of the 4 metric scores.

   * **Quick Deploy Section:** Copyable `docker-compose.yml` snippet + `DeployCtaCard` (contextual affiliate CTA).

   * **Replaces Section:** Internal links to `/alternatives/[paid-tool-slug]` for strong internal SEO linking.

4. **Submit & Sponsor Page (`/submit`):**

   * Two clean side-by-side paths:

     * **Free Community Submission:** Links to pre-filled GitHub Issue template (`.github/ISSUE_TEMPLATE/submit-tool.yml`).

     * **Featured / Skip the Queue:** Links to Polar.sh checkout for pinned placement + expedited review.

## 9. Monetization & Zero-Friction Revenue Wiring

Centralize all revenue links in `src/config/site.ts`:

```ts
export const SITE_CONFIG = {
  name: "Git to Look",
  slug: "git-to-look",
  tagline: "Lightweight open-source alternatives you can actually run.",
  url: "https://git-to-look.pages.dev", // Update to https://gittolook.dev once revenue covers $10-$12
  githubRepo: "YOUR_USERNAME/git-to-look",
  affiliates: {
    railwayReferralCode: "YOUR_RAILWAY_CODE",
    digitalOceanRefUrl: "https://m.do.co/c/YOUR_DO_CODE",
  },
  polar: {
    featuredListingCheckoutUrl: "https://buy.polar.sh/YOUR_FEATURED_LINK",
    monthlySponsorCheckoutUrl: "https://buy.polar.sh/YOUR_SPONSOR_LINK",
  },
};
```

### Placement Rules

* **Contextual Deploy Card (`DeployCtaCard.astro`):** Appears directly beside/below the `docker-compose.yml` snippet on `/tool/[slug]`:

  * If `railway_template_slug` exists: show *"1-Click Deploy on Railway"* linking to `https://railway.com/template/${slug}?referralCode=${code}`.

  * If `min_ram_mb <= 1024`: show *"Self-Host on a \$4/mo DigitalOcean Droplet"* linking to `digitalOceanRefUrl`.

  * Include a small, honest affiliate disclosure note (*"Affiliate links help keep Git to Look free & ad-free"*).

* **Featured Cards:** Entries with `"is_featured": true` pin cleanly to the top of matching category/alternatives lists with a minimalist `Featured` pill.

* **Sponsor Slot:** Single non-intrusive card slot at the top of the homepage grid linking to `monthlySponsorCheckoutUrl`.

## 10. Starter Seed List (Initial 15 High-Intent Targets)

Use these high-demand paid tools and verified lightweight open-source alternatives to seed Phase 1 (target: 40–50 total entries before public launch):

| Paid SaaS Target | Category | Low-Resource Open-Source Alternatives to Seed | 
| ----- | ----- | ----- | 
| **Google Analytics** | Analytics | `umami-software/umami`, `usefathom/fathom`, `medama-io/medama` | 
| **Firebase / Auth0** | Backend / Auth | `pocketbase/pocketbase`, `supabase/supabase` (cloud free tier), `supertokens/supertokens-core` | 
| **Datadog / UptimeRobot** | Monitoring | `louislam/uptime-kuma`, `henrygd/beszel`, `TwiN/gatus` | 
| **Pushover / Twilio Alerts** | Notifications | `binwiederhier/ntfy`, `gotify/server`, `apprise/apprise` | 
| **Notion** | Knowledge / Docs | `usememos/memos`, `silverbulletmd/silverbullet`, `AppFlowy-IO/AppFlowy` | 
| **Airtable** | Spreadsheets / DB | `nocodb/nocodb`, `baserow/baserow`, `teableio/teable` | 
| **Vercel / Heroku** | Self-Host PaaS | `coollabsio/coolify`, `Dokploy/dokploy`, `caprover/caprover` | 
| **1Password / Bitwarden Cloud** | Security | `dani-garcia/vaultwarden` | 
| **Typeform** | Forms | `formbricks/formbricks`, `heyform/heyform`, `OpnForm/OpnForm` | 
| **Mailchimp / Resend** | Email / Newsletters | `knadh/listmonk`, `useplunk/plunk` | 
| **Calendly** | Scheduling | `calcom/cal.com`, `rallly/rallly` | 
| **Linktree / Bitly** | Links | `thedevstack/dub`, `shlinkio/shlink`, `YOURLS/YOURLS` | 
| **Dropbox / Google Drive** | File Sharing | `filebrowser/filebrowser`, `mickael-kerjean/filestash`, `kyantech/Palmr` | 
| **Postman** | API Client | `usebruno/bruno`, `hoppscotch/hoppscotch` | 
| **Jira / Linear** | Project Tracking | `makeplane/plane`, `vikunja/vikunja`, `plankanban/planka` | 

## 11. Phased Execution Checklist (Agent Task Board)

Both agents should update checkboxes as tasks are completed.

### Phase 0: Repository & Config Foundation *(Lead: Claude Code)*

* [x] Initialize Astro + TypeScript (strict) + Tailwind CSS + `@astrojs/sitemap` with package name `git-to-look`.

* [x] Create `wrangler.jsonc` configured for Cloudflare Workers Static Assets (`name: "git-to-look"`, `assets.directory: "./dist"`).

* [x] Define shared types and Zod schemas in `src/types/catalog.ts`.

* [x] Create centralized `src/config/site.ts` with **Git to Look** branding.

* [x] Add `scripts/validate-data.ts` and wire `npm run validate:data`.

### Phase 1: Seed Data Curation *(Lead: Antigravity + Human Verification)*

* [x] Populate `data/paid-tools.json` with the 15 paid SaaS targets above.

* [x] Create initial 15–40 vetted tool files in `data/tools/*.json` with verified RAM estimates, license types, and clean `docker-compose.yml` snippets.

* [x] Pass `npm run validate:data` with zero errors.

### Phase 2: Automated GitHub Sync & Search Index *(Lead: Claude Code)*

* [x] Implement `scripts/sync-github.ts` with batched GitHub GraphQL queries and the Health Score algorithm (Section 6).

* [x] Add resilient fallback so a single failed repo lookup retains its last known metrics.

* [x] Implement `scripts/build-search-index.ts` outputting a compact `public/search-index.json` for MiniSearch.

* [x] Create `.github/workflows/sync-catalog.yml` (daily 03:00 UTC cron + manual dispatch).

* [x] Test local run of `npm run sync:github` and verify `src/data/catalog.json` generation.

### Phase 3: Modern Minimalist UI & Interactive Filtering *(Lead: Antigravity)*

* [x] Build `BaseLayout.astro` with light/dark theme toggle (no FOUC), clean typography, semantic SEO/OG tags, and canonical URLs.

* [x] Build `ToolCard.astro` with Health Score badge, RAM badge, License badge, Docker indicator, and Replaces pills.

* [x] Build `SearchAndFilter.tsx` interactive island powered by MiniSearch with URL query-param synchronization (`?ram=256&docker=true&q=analytics`).

* [x] Build `index.astro`, `alternatives/[slug].astro` (with comparison table), `tool/[slug].astro` (with `HealthBreakdown.astro` and copyable `DockerSnippet.astro`), `submit.astro`, and `about.astro`.

### Phase 4: Monetization, Submissions & Cloudflare Launch *(Joint)*

* [x] Create `.github/ISSUE_TEMPLATE/submit-tool.yml` for structured free community submissions.

* [x] Build `DeployCtaCard.astro` and `SponsorSlot.astro` pulling URLs strictly from `src/config/site.ts`.

* [x] Verify `sitemap-index.xml` and `robots.txt` output in `dist/`.

* [ ] Connect public GitHub repo (`git-to-look`) to Cloudflare Workers Static Assets and enable Cloudflare Web Analytics.

* [ ] Submit sitemap to Google Search Console.

### Phase 5: Organic Launch & Distribution *(Human)*

* [ ] Share benchmarked launch post on `r/selfhosted`, `r/opensource`, and Hacker News (`Show HN`).

* [ ] Tag/notify maintainers of top featured repos for organic backlinks.

* [ ] Reinvest first \$10–$12 in revenue into `gittolook.dev` on Cloudflare Registrar.

## 12. Definition of Done (MVP Verification Gate)

Before considering the MVP complete, both agents must verify:

1. `npm run validate:data` exits `0`.

2. `npx astro check` reports zero TypeScript or Astro template errors.

3. `npm run build` completes cleanly and generates static HTML for `/`, all `/alternatives/[slug]`, and all `/tool/[slug]` routes plus `sitemap-index.xml`.

4. Zero client-side requests to `api.github.com` in browser DevTools Network tab.

5. Light mode and Dark mode both pass WCAG AA contrast checks on all badges, cards, and interactive controls.

6. Search and multi-filter combinations respond in under 50ms client-side on mobile and desktop viewports.

## 13. Post-MVP Future Roadmap (Phase 6+)

Execute these upgrades **after** the MVP is live and indexed. Each feature keeps infrastructure costs at **\$0** while transforming **Git to Look** from a static directory into a verified benchmark dataset and AI-agent discovery layer.

### Phase 6: AI-Native Discovery (`llms.txt` & `llms-full.txt`) *(Lead: Claude Code | Effort: ~2 hours | Cost: $0)*

Make the catalog natively readable by AI coding assistants and search agents with zero runtime overhead.

* **Implementation:**
  * Add `scripts/build-llms-txt.ts` (or Astro static endpoints `src/pages/llms.txt.ts` and `src/pages/llms-full.txt.ts`) executed during `npm run build`.
  * **`/llms.txt`:** Concise Markdown index listing site purpose, methodology, and categorized links to `/alternatives/[slug]` and `/tool/[slug]`.
  * **`/llms-full.txt`:** Complete structured Markdown dump of `src/data/catalog.json` including verified `min_ram_mb`, `license`, `health_score`, `replaces`, and `docker_compose_snippet` so LLMs can ground stack recommendations in verified specs.
* **Checklist:**
  * [ ] Generate `dist/llms.txt` and `dist/llms-full.txt` at build time.
  * [ ] Reference `/llms.txt` in `public/robots.txt` and footer metadata.

### Phase 7: Interactive Stack Composer (`/stack`) *(Lead: Antigravity | Effort: 1 weekend | Cost: $0)*

High-converting, 100% client-side utility that turns multi-tool browsing into immediate VPS affiliate conversions.

* **Implementation:**
  * Create `src/pages/stack.astro` + `src/components/StackComposer.tsx` interactive island.
  * Allow users to select 2–6 paid SaaS tools they want to replace (or add specific open-source tools directly from `ToolCard` via a `"Add to Stack"` button).
  * **Client-Side Calculations:**
    * Sum total `min_ram_mb` + OS/Docker overhead buffer (`+256 MB`).
    * Recommend the lowest-cost VPS tier that comfortably fits the combined footprint (e.g., `$4/mo 512MB`, `$6/mo 1GB`, `$12/mo 2GB` DigitalOcean Droplet) with a contextual affiliate CTA from `src/config/site.ts`.
    * Merge each selected tool's `docker_compose_snippet` into a single downloadable/copyable `docker-compose.yml` file (auto-resolving port collisions where needed and appending a shared Docker network).
    * Support shareable stack URLs via query parameters (e.g., `/stack?tools=umami,pocketbase,ntfy`).
* **Checklist:**
  * [ ] Build `StackComposer.tsx` with combined RAM meter and VPS tier recommender.
  * [ ] Implement safe client-side YAML merge & one-click `docker-compose.yml` download.
  * [ ] Add `"Add to Stack"` toggle to `ToolCard.astro` and `/tool/[slug]`.

### Phase 8: Free Remote MCP Server (`/mcp`) *(Lead: Claude Code | Effort: 1 weekend | Cost: $0)*

Expose the curated catalog as a **Streamable HTTP Model Context Protocol (MCP)** server so developers using Claude Code, Cursor, or Windsurf can query verified low-resource tools directly inside their IDE.

* **Hosting & Limits:** Runs on the same **Cloudflare Workers** deployment (free tier: 100,000 requests/day, 10ms CPU per invocation). Reads directly from the bundled static `catalog.json` with zero external database calls.
* **MCP Tools to Expose:**
  * `search_alternatives({ replaces?, max_ram_mb?, license_type?, docker_only?, min_health_score? })`: Filters and returns matching tools sorted by `health_score`.
  * `get_tool_details({ slug })`: Returns full metadata, health breakdown, and `docker_compose_snippet`.
  * `estimate_stack({ slugs[] })`: Returns combined RAM estimate and recommended VPS tier.
* **Checklist:**
  * [ ] Add Cloudflare Worker route handler for `/mcp` alongside static asset serving in `wrangler.jsonc`.
  * [ ] Implement read-only MCP JSON-RPC / Streamable HTTP endpoints backed by bundled `catalog.json`.
  * [ ] Add an `/mcp` documentation section on `/about` with copy-paste setup snippets for Claude Code and Cursor.

### Phase 9: Automated Docker RAM Benchmarking *(Lead: Claude Code | Effort: Medium-High | Cost: $0)*

Replace manual RAM estimates with reproducible, timestamped telemetry—creating an original dataset that large directories do not track.

* **Implementation:**
  * Add `.github/workflows/benchmark-ram.yml` running weekly on a public Ubuntu GitHub Actions runner (`cron: '0 4 * * 0'`).
  * For each tool with `has_docker_compose: true`, spin up its container in an isolated network, wait for readiness/healthcheck (up to 60s), and record:
    * Idle working-set memory via Linux `cgroup v2` (`memory.current` minus `inactive_file` from `memory.stat`).
    * Compressed/uncompressed Docker image size (`docker image inspect`).
    * Benchmark timestamp (`benchmarked_at`) and image digest.
  * Write telemetry to `src/data/benchmarks.json` (merged into `catalog.json` during sync) and display a `"Verified Benchmark"` badge on `/tool/[slug]` with the exact test date and image tag.
* **Checklist:**
  * [ ] Create `scripts/benchmark-docker.ts` with strict per-container timeouts and cleanup (`docker compose down -v`).
  * [ ] Add `benchmark` optional object to `src/types/catalog.ts`.
  * [ ] Schedule weekly GitHub Actions benchmark workflow with batched matrix jobs so runs stay fast and free.