# 11 – Reports and deadlines (F-7)

**Requirements:** A-75, A-77, A-78, A-79, A-80 · **Depends on:** 06, 05

## Read first
- `CLAUDE.md` (the tool never submits reports), `docs/requirements.md` sections 3, 4 (R-1, R-2), 5.1 (F-7), 6 (workarounds for the final-report deadline), `docs/anforderungen.md` section 2, DBML group 9 (`vorfall`, `meldung`, `frist`)

## Scope
Prepare reports and track the three deadlines. **The tool never submits anything to an authority;** a human files via the ENISA Single Reporting Platform. This must be visible in the UI.

## Steps
1. **Deadline logic** in `src/lib/cra/deadlines.ts` (pure): from type (actively exploited vulnerability / severe incident) and time of awareness (`kenntnis_am`) compute early warning (24 h), notification (72 h) and final report. Final-report rule per requirements.md section 6: incident = 72 h + 1 month; vulnerability = provisional, adjustable once a fix exists, with a UI hint. Status per deadline: offen / fällig / überfällig / eingereicht. Be explicit about time zones (store UTC, show local).
2. **Wizard "Meldung vorbereiten":** type, product, CVE or incident, time of awareness → creates the report and the three deadlines.
3. **Report page:** three deadlines with live countdown and status; structured report text per stage, ready to copy; link to the ENISA platform; record what was submitted, when and by whom, plus optional confirmation upload (A-79, A-80).
4. **Dashboard banner** hook: expose a service that returns running deadlines for plan 10.
5. **Explainer page** "Wer muss was wann melden" (static content with sources and Stand; coordinating CSIRT and the duty to inform users as guidance text, not stored).
6. Role checks: who may prepare and mark as submitted.

## Tests
- Deadlines for both report types including the final-report rule, around boundaries (exactly at 24 h, 72 h, month-end, daylight-saving change).
- Status transitions; marking as submitted records user and time.
- Tenant isolation for reports.

## Done when
- Preparing a report shows three deadlines and the early warning can be marked as submitted; no code path sends data to an external authority.
- `lint`, `typecheck`, `build`, `test` pass.

## Out of scope
Direct submission, e-mail/chat notifications, automatic detection from SBOM scans (v2).
