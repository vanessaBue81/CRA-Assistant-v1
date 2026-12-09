# 08 – Requirements and measure catalog (F-4)

**Requirements:** A-24, A-34, A-35, A-36, A-37, A-38, A-44 · **Depends on:** 03, 05

## Read first
- `CLAUDE.md`, `docs/requirements.md` section 5.1 (F-4), 4 (R-3, R-4), DBML group 7 (`kategorie`, `paragraph`, `massnahmenkatalog_version`, `massnahme`, `massnahme_deaktivierung`, `massnahme_geltung`, `massnahme_paragraph`, `massnahme_klasse`, `auspraegung`, `pruefpunkt`)

## Scope
Readable Annex I catalog and the measure catalog, including tenant-own measures. Answering measures per product is plan 09.

## Steps
1. **Requirements page** (`anforderungen/`): Annex I Part I / II as a readable catalog with wording, Fundstelle and Stand (A-24); search; link from each requirement to the measures that cover it (A-34).
2. **Measure catalog page** (`massnahmen/`): list by category and type (prozessual, technisch, personell; A-37), detail with description, levels (*Ausprägungen*), checklist items (*Prüfpunkte*, tagged by development phase) and mapped requirements (A-38, A-34).
3. **Tenant own measures** (A-35): create/edit with type, levels, checklist, mapping to paragraphs, and where they apply (`massnahme_geltung`); who may create: Security Champion (A-93).
4. **Deactivation** of deactivatable shipped measures per tenant (`massnahme_deaktivierung`, A-36).
5. **Secure development help** (A-44): view that lists the development-phase checklist items of the relevant measures in order.
6. Catalog versions (`massnahmenkatalog_version`) are shown, not edited (operator admin is out of v1).
7. **Disclaimer:** the catalog is guidance, not proof of conformity (R-3).

## Tests
- Tenant measures are invisible to other tenants; shipped measures are shared read-only.
- Deactivation only works on deactivatable measures and only for the own tenant.
- Role checks: Security Champion can create, Nur-Lesen cannot.

## Done when
- All seeded requirements and measures browsable with Fundstelle/Stand; own measure creation and deactivation work.
- `lint`, `typecheck`, `build`, `test` pass.

## Out of scope
Editing the shipped catalog (operator), answering measures (09), implementation plans.
