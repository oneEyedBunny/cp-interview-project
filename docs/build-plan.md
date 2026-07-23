# Build Plan

## Context

This site is a live, interactive companion to a 3-phase CivicPlus take-home for the
Embedded AI Engineer (G&A) role — chosen over a static doc/slide so the reviewing
team can explore the material directly, and as a demonstration of engineering
practice: DRY/SRP code, a considered CSS architecture, clear information flow, and
sound overall structure.

## Structure

- **Phase 1 — Ranked Opportunities**: 5 AI automation opportunities for G&A, stack-ranked
  by hypothetical impact, each with process, AI fit, impact hypothesis, and an effort/risk read.
- **Phase 2 — Solution Architectures**: diagrams and explicit design calls for 2 of the 5
  opportunities — data sources, orchestration, human-in-the-loop checkpoints, downstream systems.
- **Phase 3 — n8n Mock Flow**: a working mock automation, screenshot + JSON export.
- **Evaluation Metrics**: the Effort and Risk rating criteria, plus the Impact Hypothesis
  calculation, kept together in one place since they're the lens the other three phases
  are read through.

## Stack & decisions

- **React + TypeScript (strict) + Vite.**
- **CSS Modules with design tokens**, not a utility framework — scoped, component-owned
  stylesheets built on a shared token system (color, type, spacing, radius).
- **Tabbed single-page app.** Four tabs (Phase 1, Phase 2, Phase 3, Evaluation Metrics),
  synced to the URL hash so any view is bookmarkable/shareable and browser back/forward
  works, without pulling in a full router for four destinations.
- **Data-driven content.** Every phase's content lives as typed data (`src/data/*.ts`),
  not JSX prose — components render whatever shape the data provides, so content changes
  and re-ranking never touch component code.
- **Deployed on Vercel**, connected directly to this GitHub repo.

## Design system

Targeting the visual register of modern developer-facing SaaS (Linear, Vercel, Stripe,
GitHub): minimal, whitespace-heavy, thin borders over shadows, color used sparingly. The
site ships one theme — a dark palette, no light mode or toggle.

- **Color:** primary blue `#2563EB`, secondary indigo `#4F46E5`, accent cyan `#06B6D4`, on a
  `#0F172A` background with `#1E293B` surfaces and `#334155` borders — mostly neutral, with
  primary/indigo/cyan reserved for emphasis (links, active states, stat chips) rather than
  general chrome.
- **Status colors:** a standard red/orange/green scale, used only on Effort/Risk indicators,
  styled as soft-tint pills rather than solid fills.
- **Type:** Inter for UI text (Bold for hero, SemiBold for headings/buttons, Regular for
  body), JetBrains Mono for code/JSON — both self-hosted, no external font requests.
- **Spacing & shape:** an 8px spacing grid; 12–16px radii on cards, 10–12px on buttons;
  1px borders as the default separator, shadows used sparingly.

## Component architecture

Each component has one job, composed rather than duplicated:

- `RiskEffortBadge` — a single reusable rating indicator, driven by data, used identically
  on idea cards and in the Evaluation Metrics tables.
- `RatingTable` — one generic table shape, reused for both the Effort and Risk criteria.
- `TabPanel` / `TabNav` — a small tab system with URL-hash sync, so navigation state isn't
  duplicated per tab. `TabsContext` also carries a cross-tab deep link — clicking "Calculation
  Details" on an idea card jumps to Evaluation Metrics with that idea's row already expanded
  and scrolled into view.
- `Expander` — a single shared expand/collapse animation (built on
  `react-transition-group`), reused by idea cards, Phase 2 architecture cards, and each Impact
  Calculation table row's assumptions panel.
- `DiagramImage` — renders each Phase 2 architecture diagram as a static SVG asset.
- `ImpactCalcTable` — the Impact Hypothesis calculation grid, with a per-row expandable
  assumptions breakdown and a Global Assumptions section shared across all five ideas.

## Content status

All five Phase 1 ideas, both Phase 2 architecture deep-dives, the Phase 3 n8n mock, and the
Evaluation Metrics criteria/calculations are fully written — there's no placeholder or
"coming soon" content left in the data or the components that render it.
