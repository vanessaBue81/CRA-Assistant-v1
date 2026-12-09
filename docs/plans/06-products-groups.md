# 06 – Products and groups (F-2)

**Requirements:** A-01, A-02, A-04, A-05, A-08, A-21, A-22, A-23 · **Depends on:** 03, 05

## Read first
- `CLAUDE.md`, `docs/requirements.md` section 5.1 (F-2) and 7 (A-08 decision), DBML group 4 (`produkt`, `produktgruppe`, `produktcluster`, `produktvorlage`, `produktversion`, `person`)
- `docs/anforderungen.md` rows for the A-xx above

## Scope
Product inventory, product detail shell, groups, clusters and persons. The detail tabs *Einstufung*, *Maßnahmen* and *Nachweise* are placeholders filled by plans 07 and 09.

## Steps
1. **Services** in `src/lib/` (tenant-scoped via plan 04): products, groups, clusters, persons. Zod schemas for input; role/scope checks via `can()`.
2. **Product list** (`produkte/`): table with filters group, class, scope result, status, owner; search; "+ Produkt anlegen".
3. **Create wizard**: from scratch, from template (`produktvorlage`), or replicate an existing product (A-08, both per v1 decision). Master data per A-02, origin per A-04 (self-developed, bought and white-labelled, imported, trade goods), owner as `person` (A-05).
4. **Product detail** (`produkte/[id]/`) with tabs *Übersicht · Einstufung · Maßnahmen · Nachweise · Versionen*; Übersicht and Versionen are real, the others show an empty state.
5. **Groups and persons** under `einstellungen/`: product groups (a product belongs to exactly one group, A-22), clusters (A-21/A-23), persons as master data without login.
6. All strings in `messages/de.json`; status badges via `StatusBadge`.

## Tests
- Create, edit, replicate and template creation produce correct rows; a product belongs to exactly one group.
- Tenant isolation test extended to products, groups, persons.
- A role with scope "own product" only sees its products.

## Done when
- A demo user can create, edit, list and filter products, and open a detail page; replicate and template flows work.
- `lint`, `typecheck`, `build`, `test`, e2e for create-product pass.

## Out of scope
Scope check and classification (07), answers (09), suppliers (v2), SBOM.
