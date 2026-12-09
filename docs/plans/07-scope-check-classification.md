# 07 – Scope check and classification (F-3)

**Requirements:** A-12, A-13, A-15 · **Depends on:** 06

## Read first
- `CLAUDE.md`, `docs/requirements.md` sections 3, 5.1 (F-3), 5.2 (questionnaire), 4 (R-2, R-4), DBML group 4 (`produkt`, `produkteinstufung`, `fernverarbeitung`, `eintrag`, `klasse`)

## Scope
Guided scope check, class selection from Annex III/IV entries, and storing every run. Results are suggestions; the manufacturer confirms.

## Steps
1. **Pure functions** in `src/lib/cra/scope.ts`: input = the four questionnaire answers (requirements.md 5.2); output = `cra_pflichtig` / `nicht_pflichtig` / `pruefen` with reasoning and references. Remote data processing recorded via `fernverarbeitung`. No UI or database in these functions.
2. `src/lib/cra/classification.ts`: Annex III/IV entry → class; manual class choice stays possible and optional entry (A-13).
3. **Wizard** in the product detail tab *Einstufung*: scope questions step by step → result with reasoning → class step with searchable Annex III/IV entry → suggested class → "Bestätigen". A user who knows the class can choose it directly (A-15).
4. **Persistence:** every run stored in `produkteinstufung` (history); result and reasoning in `produkt.geltung_begruendung` (scope-check answers as text, no schema additions).
5. **Disclaimer** visible on every result (R-2); references show Fundstelle and Stand (R-4).

## Tests (from the acceptance list)
- Router → in scope, class Wichtig I.
- Browser-only SaaS → out of scope.
- Mobile app with required cloud backend → in scope, backend counted as remote data processing.
- Medical device → out of scope.
- A rerun adds a history row without deleting the old one; tenant isolation holds.

## Done when
- Unit tests above pass; wizard works end to end for the four cases in the demo tenant.
- `lint`, `typecheck`, `build`, `test` pass.

## Out of scope
Legal interpretation beyond the four questions, gap-analysis questionnaire.
