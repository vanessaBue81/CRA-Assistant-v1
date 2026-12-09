# 01 – Design system

**Module:** F-1 · **Depends on:** 00 · **Result:** design tokens and the shared components from `design.md`, previewable on one internal page.

## Read first
- `CLAUDE.md`, `docs/design.md` (all), `docs/sources/design-reference/` (both images)

## Scope
Tokens, font and shared components only. No real pages, no data, no i18n of page content.

## Steps
1. **Tokens:** put palette (`surface`, `primary`, `accent`, `ink-muted`, `tint`), derived tones, status colors (fulfilled, open/due, overdue), radii (canvas ~32 px, cards ~24 px, pills) and font settings as CSS variables in `globals.css` and the Tailwind theme, as `design.md` section 6 requires. Map the shadcn variables onto them.
2. **Font:** Plus Jakarta Sans via `next/font`, Inter as fallback.
3. **Components** in `src/components/ui/`: Card, StatCard, PillButton, IconButton, PillFilter, DataTable, ProgressPill, DonutChart, StatusBadge. Add shadcn primitives only when a component needs one.
4. **StatusBadge** always shows an icon or label with the color, never color alone.
5. **Accessibility:** WCAG AA text contrast, visible focus ring in `accent`, keyboard operation. `accent` is not used for small text (design.md).
6. **Preview page** at a dev-only route (e.g. `/dev/design`, not linked, disabled in production) showing every component and state.
7. Component strings (labels, aria text) take props or come from translations; nothing hardcoded German inside components.

## Done when
- Tokens exist once, in one place; no component defines its own color or radius.
- Preview page renders all nine components; compare visually with the dashboard reference and note differences.
- Unit tests for StatusBadge variants (icon + label present) and a basic axe or contrast check if cheap to add.
- `lint`, `typecheck`, `build`, `test` pass.

## Out of scope
Dark mode, tenant branding (later), the app shell (05), the dashboard (10).
