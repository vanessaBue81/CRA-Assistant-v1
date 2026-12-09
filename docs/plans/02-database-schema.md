# 02 – Database schema

**Module:** F-1 · **Depends on:** 00 (and the Supabase decision, see `README.md`) · **Result:** all tables from the DBML as Drizzle schema, with migrations that apply to a fresh PGlite database.

## Read first
- `CLAUDE.md`, `docs/requirements.md` section 6, `docs/sources/cra_assistant_v2.dbml` (all)
- `docs/sources/data_model.jpg` for orientation

## Scope
Translate the DBML **1:1**: German table and column names, all ~60 tables (UI for deferred modules comes later, tables exist from the start). **No schema additions in v1.** If the DBML is contradictory or incomplete, stop and ask.

## Steps (can be split across two sessions at the group boundary)
Write one schema file per DBML group in `src/db/schema/`:

| Batch | DBML groups |
|---|---|
| 1 | 1 Mandant und Plattform · 2 Personen, Konten und Rechte · 3 Organisationen und Zulieferer · 4 Produkte |
| 2 | 5 Software und Schwachstellen · 6 Threat Models, Risiken, CE und Aussagen · 7 CRA-Katalog und Massnahmen · 8 Umsetzung und Nachweise · 9 Meldewesen und Ueberwachung |

For each table:
1. Columns, types, defaults, nullability, enums, primary and foreign keys exactly as in the DBML.
2. The *Regel* notes as database `CHECK` constraints where possible (e.g. exactly one recipient in `berechtigung`, exactly one reference in `nachweis`), otherwise record them in a list `docs/plans/02-notes.md` as "to enforce in the service layer" with the table name.
3. Unique indexes including `NULLS NOT DISTINCT` where the DBML says so.
4. A comment above each table with the A-xx / US-xx it implements, if the DBML names them.
5. Export everything from `src/db/schema/index.ts`.

Then:
- Generate migrations with drizzle-kit; **review the SQL by eye** against the DBML (spot-check at least the tables with CHECKs).
- `src/db/client.ts`: PGlite in dev and tests, Postgres via `DATABASE_URL` in production. One function to get the client; no tenant logic here (plan 04).
- Test helper to create a fresh migrated in-memory database.
- Add a `mandant_id` index on every tenant-owned table (check which tables are tenant-owned from the DBML and list them in `02-notes.md`; plan 04 depends on this list).

## Done when
- A fresh database migrates without errors (`db:migrate`), run twice with no change the second time.
- A test confirms every DBML table exists in the migrated database (table count and names compared to a list derived from the DBML) and the CHECK and unique constraints reject bad rows (a few representative cases).
- `02-notes.md` lists: tenant-owned tables, rules enforced in code, and any DBML ambiguity found.
- `lint`, `typecheck`, `test` pass.

## Out of scope
Seed data (03), queries and services, RLS policies (decided in plan 04).
