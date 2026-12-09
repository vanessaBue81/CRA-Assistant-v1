# 09 – Answers and evidence (F-5)

**Requirements:** A-30, A-31, A-33, A-39, A-40, A-41, A-45, A-86 · **Depends on:** 06, 08

## Read first
- `CLAUDE.md`, `docs/requirements.md` sections 5.1 (F-5), 7 (A-41 and A-45 decisions), DBML group 8 (`umsetzungsantwort`, `pruefpunkt_ergebnis`, `nachweis`)
- `docs/plans/02-notes.md` (rules to enforce in code, e.g. exactly one reference in `nachweis`)

## Scope
Per product: answering measures, checklists, status and effectiveness, evidence, and inheritance of answers across levels.

## Steps
1. **Effective answer logic** in `src/lib/cra/status.ts` (pure, no UI): answer levels tenant → group → product; lower levels inherit and may override (A-39/A-40). Returns the effective answer plus where it comes from.
2. **Answer service:** Ja / Nein / Unbekannt (A-30); on "Ja" the checklist items (A-31); status and effectiveness as two separate fields (A-45, v1 decision); every measure is *muss* in every class (A-41, v1 decision).
3. **Evidence** (A-33): text or file. File storage behind an abstraction in `storage/` (swap for object storage later); validate type and size; store only references in the database. Exactly one reference per evidence record (rule from the DBML).
4. **Product tab *Maßnahmen***: measures grouped by category, answer controls, checklist, inherited-from indicator ("gilt aus Gruppe …") with override.
5. **Product tab *Nachweise*** ("Alle Nachweise", A-86): all evidence of the product in one place.
6. Role/scope checks on every write; Nur-Lesen is read-only.

## Tests (from the acceptance list)
- Inheritance tenant → group → product, including product overrides and removal of an override.
- Evidence with both or neither reference is rejected.
- Tenant isolation for answers and evidence files (a file URL of tenant A is not reachable for tenant B).

## Done when
- A demo user answers three measures with evidence on a product and sees inherited answers marked correctly.
- `lint`, `typecheck`, `build`, `test`, e2e for answering pass.

## Out of scope
Supplier-based answers (A-59), implementation plans, auto-checks from scans.
