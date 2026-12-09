# 03 – Seed data

**Module:** F-1 · **Depends on:** 02 · **Result:** `npm run db:seed` fills a fresh database with the reference data and one demo tenant.

## Read first
- `CLAUDE.md`, `docs/requirements.md` sections 3, 5.1 (F-4), 6 (Seed data), `docs/sources/cra_assistant_v2.dbml`, `docs/anforderungen.md` sections 2 and 5.3

## Scope
Seed files in `src/db/seed/`, idempotent (running twice changes nothing). Reference data is shared; demo data belongs to one tenant.

## Content
| Seed | Tables | Note |
|---|---|---|
| Classes | `klasse` | Standard, Wichtig I, Wichtig II, Kritisch |
| Annex III/IV entries | `eintrag` | 19 Important I, 4 Important II, 3 Critical, each with Fundstelle and Stand |
| Annex I | `kategorie`, `paragraph` | wording, reference (Fundstelle), date (Stand); Part I (14) and Part II (8) |
| Starter measure catalog | `massnahmenkatalog_version`, `massnahme`, `massnahme_paragraph`, `massnahme_klasse`, `auspraegung`, `pruefpunkt` | ~20 measures (see requirements.md F-4), all *muss* in every class (v1 decision), checklist items tagged by development phase |
| Roles | `rolle` | Compliance Manager, Produktverantwortlicher, Security Champion, Nur-Lesen |
| Product templates | `produktvorlage` | a few typical templates |
| Demo tenant | `mandant`, `person`, `benutzerkonto`, `produktgruppe`, `produkt` and related | one tenant, a handful of products in different classes, accounts for each role (development credentials only, documented in `.env.example` or the seed README, never real) |

## Rules
- **Regulation text must be real.** Take Annex I wording and Annex III/IV entries from the official text of Regulation (EU) 2024/2847 (German version) and cite the source and date. Do not paraphrase from memory. If the text cannot be fetched, leave the field clearly marked `TODO` and list it in `03-notes.md` instead of inventing wording.
- Every regulation-derived row carries Fundstelle and Stand (R-4).
- Measure texts are guidance, not proof of conformity (R-3); keep the wording neutral.
- Seed data in German.
- Demo accounts use clearly fake emails and a development-only password that is only read from the seed script, not documented anywhere public.

## Steps
1. Reference seeds (classes, entries, categories, paragraphs), with a source/date header comment per file.
2. Measure catalog seeds with mappings to paragraphs and classes.
3. Roles and templates.
4. Demo tenant with sample data.
5. `db:seed` command; seed is idempotent (upserts or guarded inserts).

## Done when
- Fresh DB: `db:migrate` then `db:seed` succeeds; second `db:seed` changes nothing (test).
- Counts verified by test: 4 classes, 19 + 4 + 3 entries, 14 + 8 Annex I requirements.
- Every measure maps to at least one paragraph; every Fundstelle/Stand field is filled or listed in `03-notes.md`.
- `lint`, `typecheck`, `test` pass.

## Out of scope
UI for any of this (06+), tenant branding, operator admin.
