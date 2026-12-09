# 10 – Dashboard (F-6)

**Requirements:** A-27, A-47, A-48, A-49, A-50, A-55 · **Depends on:** 09 (and 11 for the deadline widgets; build those with an empty state if 11 is not done)

## Read first
- `CLAUDE.md`, `docs/design.md` section 5 (dashboard layout), `docs/requirements.md` section 5.1 (F-6), `docs/sources/design-reference/dashboard-reference.png`

## Steps
1. **Aggregation services** (tenant-scoped, pure queries plus tested calculation functions): % fulfilled overall, per requirement, per class, per product group, per product owner (A-47, A-49); open items per product (A-50).
2. **Layout per design.md:**
   - Row 1: four KPI cards: products in scope, % fulfilled, open items, running deadlines.
   - Row 2: bar chart "Erfüllung je Anforderung / Klasse" and donut "Produkte je Klasse".
   - Row 3: table "Offene Punkte" and progress-pill card "Stand je Produktgruppe".
   - Banner above row 1 while a reporting deadline runs.
3. Countdown to 11.12.2027 (all other obligations apply from this date).
4. **Read-only view** for role Nur-Lesen (A-55); filters (group, class) in the toolbar row.
5. Charts with Recharts, using tokens only; accessible (labels, not color alone).

## Tests
- Calculation functions with fixed fixtures (fulfilled / not / unknown, inherited answers).
- Tenant isolation on every aggregation.
- Nur-Lesen sees the dashboard without edit actions.

## Done when
- Dashboard shows correct numbers for the demo tenant, matching a hand calculation noted in the test.
- Visual check against the design reference.
- `lint`, `typecheck`, `build`, `test` pass.

## Out of scope
Trend history (`stand_snapshot`), dark mode, e-mail digests.
