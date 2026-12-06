# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: indie developers and small teams** who are paying for (or about to pay for) a SaaS tool and want a self-hostable open-source replacement they can actually deploy for a side project, startup, or internal stack. They arrive with a specific paid product in mind ("an alternative to Calendly / Airtable / Google Analytics"), and their job is to pick one candidate and get it running quickly, with license terms they can live with.

Secondary, not designed for first: homelabbers on small VPSes or single-board computers, and students learning to self-host. They share the same data but are not the lead audience.

## Product Purpose

Git to Look is a curated directory of lightweight, actively maintained open-source alternatives to paid SaaS and developer tools. Tagline: *"Lightweight open-source alternatives you can actually run."*

It exists because broad directories list everything and rank by stars, which surfaces abandoned or heavyweight projects. Success means a visitor leaves with one tool they can deploy today (a compose snippet in hand or a one-click deploy started) and trusts that it is still maintained.

## Positioning

**Lead claim: deploy-ready today.** When differentiators compete for space, a working `docker-compose.yml` and free-tier/cheap hosting paths come first. The supporting claims, in service of that one:

- **Small footprint:** every listing carries an idle RAM figure (`min_ram_mb`) with notes on what it covers (sidecars, database), filterable at 128 MB / 256 MB / 512 MB / 1 GB.
- **Anti-abandonware Health Score:** a transparent, deterministic 0–100 score synced daily from GitHub (commit recency 40%, release cadence 25%, issue resolution 20%, star traction 15%), with statuses thriving / active / stale / archived. Archived repos score 0 and are hidden by default.
- **License clarity:** permissive (MIT, Apache-2.0, BSD) vs copyleft (GPL, AGPL), shown before deployment.

Large directories (OpenAlternative, OpenSourceAlternative.to) don't combine these, and the angle is curation over coverage.

## Operating Context

- Visitors mostly arrive from search for "open source alternative to [paid tool]" and land on `/alternatives/[slug]` comparison pages, or on `/tool/[slug]` detail pages; the homepage `/` is a filterable, searchable directory.
- Typical next step after choosing: copy the compose snippet into a terminal/VPS, click a Railway one-click deploy, or open the GitHub repo.
- Curation runs through files in git: one JSON per tool in `data/tools/`, paid targets in `data/paid-tools.json`, Zod-validated; a daily GitHub Actions job refreshes metrics into `src/data/catalog.json`. Community submissions arrive via a GitHub Issue form; paid fast-track/featured listings via Polar.sh checkout on `/submit`.
- Two agents work the codebase: Claude Code (types, config, scripts, workflows, deploy) and Antigravity (layouts, components, pages, theme, seed data). See `CLAUDE.md`.

## Capabilities and Constraints

- **Strictly $0/month:** static Astro output on Cloudflare Workers Static Assets; no runtime database, no server compute, no paid services. Search is client-side MiniSearch over a build-time index.
- **No runtime GitHub calls:** all GitHub data is pre-fetched in CI.
- **Monetization** is limited to contextual Railway / DigitalOcean affiliate links beside the deploy snippet (with an honest disclosure line), Polar.sh featured listings (pinned, labeled "Featured"), and one labeled sponsor slot at the top of the homepage grid. No ad banners.
- **Terminology:** "Health Score", statuses *thriving / active / stale / archived*, "Docker ready", "permissive / copyleft", "Replaces: …", "Featured", "Sponsored".
- **Known data caveat:** the 90-day issue counts behind the Health Score are approximations (GitHub's `since` filter keys on last update, and "opened" counts only still-open issues). The score is transparent, not authoritative.
- **Undecided:** automated RAM benchmarking (blueprint Phase 9), `/stack` composer (Phase 7), `llms.txt` and a remote MCP endpoint (Phases 6 and 8), and the move to the `gittolook.dev` domain are planned but not built or committed.

## Brand Commitments

- Name **Git to Look**; slug/wordmark **`git-to-look`** (title case or monospace CLI-style mark). Tagline as above. Existing assets: `public/favicon.svg`, `public/og-default.png`.
- `CLAUDE.md` pins a Modern Minimalist direction: crisp 1px borders, high contrast, generous whitespace, no heavy gradients, no cluttered ad banners; first-class light and dark mode with system detection, a persistent toggle, and no theme flash.
- Every `/alternatives/[slug]` and `/tool/[slug]` page carries a unique title ending `| Git to Look`, a meta description, canonical URL and Open Graph tags.
- Voice: plain, developer-direct, transparent about method and money (affiliate disclosure, published scoring formula).

## Evidence on Hand

- 40 curated tools (`data/tools/*.json`) and 15 paid SaaS targets (`data/paid-tools.json`), with docker-compose snippets and license data.
- Live GitHub metrics and Health Scores for all 40, refreshed daily (`src/data/catalog.json`).
- Published scoring methodology on `/about`.
- **RAM figures are estimates**, not measurements. Several tool files' `ram_notes` say "Measured idle…", which overstates them; until benchmarking exists, copy must say "estimated" and never "verified" or "measured".
- Compose snippets have not been confirmed to run as written; do not label them "tested".
- **None yet:** testimonials, user or traffic numbers, sponsors, featured listings, press, maintainer endorsements. Do not fabricate any of these.

## Product Principles

1. **Get them running.** Every surface should shorten the path from "I need an alternative to X" to a deployed tool.
2. **Honest numbers only.** Show the method, label estimates as estimates, and never inflate a metric or a claim.
3. **Curation over coverage.** Fewer, vetted entries beat a long list; abandoned or archived projects are demoted, not hidden from scrutiny.
4. **Money stays visible and secondary.** Affiliate, featured and sponsor placements are clearly labeled and never displace the best-fit tool.
5. **Free to run, free to use.** No feature may add a recurring cost or a runtime dependency.

## Accessibility & Inclusion

WCAG 2.1 AA contrast in both light and dark mode on all badges, cards and interactive controls (blueprint Definition of Done). Search and filtering must stay responsive (<50 ms) on mobile.
