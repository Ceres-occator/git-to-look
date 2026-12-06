---
name: Git to Look
description: Lightweight open-source alternatives you can actually run.
colors:
  prompt-green: "#047857"
  prompt-green-bright: "#34d399"
  canvas: "oklch(1 0 0)"
  canvas-night: "oklch(0.145 0 0)"
  panel: "oklch(0.985 0 0)"
  panel-night: "oklch(0.205 0 0)"
  raised: "oklch(0.97 0 0)"
  hairline: "oklch(0.922 0 0)"
  hairline-night: "oklch(0.269 0 0)"
  control-edge: "oklch(0.87 0 0)"
  control-edge-night: "oklch(0.371 0 0)"
  ink: "oklch(0.145 0 0)"
  ink-night: "oklch(0.985 0 0)"
  graphite: "oklch(0.439 0 0)"
  graphite-night: "oklch(0.708 0 0)"
  slate-muted: "oklch(0.556 0 0)"
  status-thriving: "oklch(0.696 0.17 162.48)"
  status-active: "oklch(0.685 0.169 237.323)"
  status-stale: "oklch(0.769 0.188 70.08)"
  status-archived: "oklch(0.645 0.246 16.439)"
typography:
  display:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "3rem"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.4
  title-small:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
  lead:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
  data:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
    fontFeature: "'tnum' 1"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    height: "36px"
    padding: "0 16px"
  button-primary-night:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    height: "36px"
    padding: "0 16px"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    height: "36px"
    padding: "0 16px"
  button-secondary-hover:
    backgroundColor: "{colors.raised}"
  chip-filter:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: "28px"
    padding: "0 10px"
  chip-filter-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.md}"
    height: "28px"
    padding: "0 10px"
  meta-tag:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.data}"
    rounded: "{rounded.md}"
    padding: "4px 8px"
  input-search:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    height: "44px"
    padding: "0 16px"
  card-tool:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "20px"
  panel-filters:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.xl}"
    padding: "16px"
  code-block:
    backgroundColor: "{colors.canvas-night}"
    textColor: "{colors.ink-night}"
    typography: "{typography.data}"
    rounded: "{rounded.xl}"
    padding: "16px"
---

# Design System: Git to Look

## Overview

**Creative North Star: "The Spec Sheet"**

Git to Look reads like a component datasheet: plain facts in aligned columns, every figure labeled, nothing decorative. A visitor comparing self-hostable tools should be able to scan a card the way an engineer scans a part's spec, finding RAM, license, compose readiness and health in fixed places, without hunting. The voice is exact, candid and terminal-native: numbers sit in monospace, estimates say they are estimates, and the only flourish is the `>_` shell prompt borrowed from the logo.

The system is achromatic. Near-black and white neutrals carry every surface, 1px hairlines carry structure, and a single accent, Prompt Green, appears only where it means "you can deploy this with a compose file" or "this has keyboard focus". Status color exists, but only as small dots beside a written status word, never as a fill. Light and dark modes are first-class twins: every token has a night counterpart, and the theme follows the system setting until the visitor toggles it.

Density is moderate. Directory pages are operational (search, filter, compare), so patterns visitors already know earn their place: a search field, segmented filter chips, a card grid, a comparison table. Character lives in the precise details, not in layout novelty.

**Key Characteristics:**
- Achromatic neutrals with one functional accent (Prompt Green)
- 1px hairline borders, no shadows, one faint panel surface step
- Monospace for every figure, repo path and file name; sans for prose and controls
- Weight 500 maximum for headings; hierarchy from size and color
- Sentence case everywhere; no uppercase tracked labels, no eyebrows
- Status as a colored dot plus a word, never a colored pill

## Colors

A grayscale instrument panel with one green indicator light.

### Primary
- **Prompt Green** (#047857 light, #34d399 dark as Prompt Green Bright): the green of the `>_` prompt in the logo. It marks compose-ready tools (the `>_ compose` tag, the `>_ ready` table cell, the snippet header), keyboard focus rings, text selection tint and the text caret. Light mode uses the darker value so it clears 4.5:1 as text on white; dark mode uses the bright value. Defined as CSS tokens `--color-prompt` and `--color-prompt-dark` in `src/styles/global.css`.

### Neutral
- **Canvas** (white) / **Canvas Night** (near-black): page and card background.
- **Panel** / **Panel Night**: the one surface step, used for the filter panel, stats strip and deploy card, applied at 40–70% opacity over the canvas so it reads as a faint tint rather than a block.
- **Raised**: hover fill on secondary buttons and the off-white primary button in dark mode.
- **Hairline** / **Hairline Night**: card, panel and table borders and dividers.
- **Control Edge** / **Control Edge Night**: the slightly stronger border on interactive controls (inputs, secondary buttons, filter chips). Hover darkens a control's border one more step.
- **Ink** / **Ink Night**: headings, names, figures and primary text.
- **Graphite** / **Graphite Night**: secondary text, taglines, descriptions.
- **Slate Muted**: meta text, captions, labels, placeholders (also Graphite Night in dark mode).

### Status (semantic, dot-only)
- **Thriving** (emerald), **Active** (sky), **Stale** (amber), **Archived** (rose): Health Score status. Rendered only as an 8–10px dot beside the score and the status word.

### Named Rules
**The One Indicator Rule.** Prompt Green means "compose-ready" or "focused" and nothing else. It never fills a button, never tints a surface, never decorates a heading.

**The Dot, Not the Pill, Rule.** Semantic color is a small dot next to words that already carry the meaning. Never a colored badge, colored border or colored text block.

## Typography

**Body Font:** the platform sans stack (ui-sans-serif, system-ui, Segoe UI, Roboto, Helvetica Neue, Arial)
**Data Font:** the platform monospace stack (ui-monospace, SFMono-Regular, Menlo, Consolas), with tabular figures

**Character:** a neutral system sans for reading and controls, paired with monospace wherever the content is data: RAM figures, star counts, scores, repo paths, file names, dates. The mono is the spec-sheet column, not a costume.

### Hierarchy
- **Display** (500, 3rem desktop / 2.25rem mobile, 1.08, -0.025em, balanced): the homepage tagline only.
- **Headline** (500, 2.25rem, 1.1, -0.025em): page titles (tool name, comparison title, Methodology, Submit).
- **Title** (500, 1.25rem): section headings such as Quick deploy and Health Score.
- **Title Small** (500, 1rem): card tool names and minor section headings.
- **Lead** (400, 1.125rem, 1.625): the homepage intro paragraph, max ~42rem.
- **Body** (400, 0.875rem, 1.625): taglines, descriptions, methodology prose; 65–75ch measure.
- **Label** (400–500, 0.75rem): control labels, captions, footer links. Sentence case, no tracking.
- **Data** (mono 400–500, 0.75–0.875rem, tabular): every number, path and file name.

### Named Rules
**The 500 Ceiling Rule.** No weight above 500 for headings. Hierarchy comes from size and the Ink/Graphite/Muted color steps.

**The No-Eyebrow Rule.** No small uppercase label above a heading, and no uppercase tracked labels anywhere. A heading carries its own weight.

**The 12px Floor Rule.** No text below 0.75rem (12px).

## Layout

A single centered column capped at 72rem (1152px) with 16px side padding on mobile and 24px from 640px up. The header, every page body and the footer share that column, so left edges line up from logo to footer; reading pages (Methodology) narrow to 48rem.

Directory results use a card grid: 1 column on mobile, 2 from 768px, 3 from 1024px, with 16px gaps. The filter panel sits above the grid; on mobile it collapses behind a Filters button. The one sponsor slot spans the full grid width after the first three results (dense grid flow fills any gap at two columns). Comparison tables scroll horizontally inside their bordered container on narrow screens.

Spacing follows the 4px Tailwind scale. Inside controls 4–12px, between related items 8–16px, between groups 16–24px, between page sections 48px. Headings get more space above than below. Controls share fixed heights: 28px filter chips, 32px nav and small buttons, 36px page buttons, 44px search and sort fields.

On mobile the header drops the Directory and GitHub links (the logo goes home, GitHub is in the footer) and shortens "Submit a tool" to "Submit"; the wordmark never wraps.

## Elevation & Depth

Flat, as a hard rule. Nothing casts a shadow. Depth comes from two devices only: 1px hairline borders around every container, and a single faint surface step (Panel) for grouped controls and fact strips. Hover on cards and chips is a border darkening, not a lift. The sticky header is the one translucent surface: Canvas at 90% with a backdrop blur, separated by a hairline.

### Named Rules
**The Flat Sheet Rule.** No `box-shadow`, no drop shadow, no glow, no lift on hover. If something needs to stand apart, give it a hairline or the Panel step.

## Shapes

Gently rounded, rectangular forms, sized by role: small tags and the copy button 6px, buttons and inputs 8px, cards, panels, tables and the code block 12px. Full rounding is reserved for status dots and progress bars; controls are never pills. Inner radii step down from their container (a 12px card holds 6px tags).

## Components

Crisp and responsive: quiet at rest, with clear, quick color or border feedback on hover and press (150ms color transitions), and a visible Prompt Green focus ring on every interactive element.

### Buttons
- **Shape:** gently rounded (8px), fixed height (36px on pages, 32px in the header), 16px side padding, label type at weight 500.
- **Primary:** Ink fill with white text in light mode; Raised off-white fill with Ink text in dark mode. One per view (View on GitHub, Deploy on Railway, Get a featured listing). Hover drops opacity to 90%.
- **Secondary:** Canvas background, Control Edge border, Ink text. Hover fills with Raised.
- **Focus:** 2px Prompt Green outline, 2px offset.
- **Labels:** sentence case, name the action, no trailing arrows or exclamation marks.

### Chips
- **Filter chips:** 28px tall, 6px radius, Control Edge/Hairline border, Canvas background. Selected: Ink fill with Canvas text (inverted in dark mode), `aria-pressed`. RAM chips use the data font.
- **Meta tags (on cards):** 6px radius, Hairline border, data font: `>_ compose` (prompt in Prompt Green) and `~256 MB RAM`. Estimates are prefixed with `~`.

### Cards / Containers
- **Corner Style:** 12px.
- **Background:** Canvas; the whole card is a link via the name's stretched hit area.
- **Shadow Strategy:** none (see Elevation).
- **Border:** Hairline, darkening one step on hover.
- **Internal Padding:** 20px.
- **Fixed anatomy:** name + optional Featured tag, repo path (data), health dot + score + status word (top right), two-line tagline, meta tags, license line (`GPL-3.0 · copyleft`), then a footer pinned to the bottom with "Replaces …" and star count.

### Inputs / Fields
- **Style:** 44px tall, 8px radius, Control Edge border, Canvas background, body type; placeholder in Slate Muted ("Search tools or the SaaS they replace").
- **Focus:** border shifts to Ink, plus the Prompt Green focus ring.
- **Loading:** a muted "Loading" label inside the right edge while the search index loads.

### Navigation
- Sticky 56px header: wordmark (`>_` tile + `git-to-look` in the data font) left; text links in Graphite turning Ink on hover; one bordered Submit button; GitHub icon; 32px bordered theme toggle with 1.5px-stroke sun/moon icons.

### Compose Block (signature)
- The `docker-compose.yml` snippet on tool pages is the product's centerpiece: always dark (Canvas Night) in both themes, 12px radius, a 44px header bar reading `>_ docker-compose.yml · {Tool}` with the prompt in Prompt Green Bright, and a small Copy button that confirms with "Copied". It comes before the Health Score on the tool page.

### Health Score Readout (signature)
- A large data-font score (`99/100`) with a status dot and word, then four labeled rows (name, weight, score, 6px progress bar in Ink, one-line evidence such as "122 closed, 22 still open"). Rows are separated by space, not boxed.

## Do's and Don'ts

### Do:
- **Do** put every number, repo path and file name in the data font with tabular figures.
- **Do** mark estimated figures visibly: an "Est." label or a `~` prefix (`~256 MB RAM`).
- **Do** reserve Prompt Green (#047857 / #34d399) for compose-ready markers and focus.
- **Do** show Health Score status as a dot plus the score plus the word.
- **Do** keep controls on fixed heights (28 / 32 / 36 / 44px) and radii by role (6 / 8 / 12px).
- **Do** keep page content inside the shared 72rem column so edges align with the header.
- **Do** ship every change in both light and dark mode at WCAG AA contrast.

### Don't:
- **Don't** use box-shadows, glows, gradients or hover lifts.
- **Don't** use colored badges or pills for status or license type; copyleft is written out, not colored.
- **Don't** set headings above weight 500, or any text below 12px.
- **Don't** add eyebrow labels, uppercase tracked labels or numbered section headings.
- **Don't** let the sponsor slot or affiliate buttons outrank tool content visually: they use the secondary or dashed-border treatment and carry a visible label.
