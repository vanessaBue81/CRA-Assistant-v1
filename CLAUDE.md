# CRA Assistant v1

Multi-tenant web app that helps companies manage their obligations under the EU Cyber Resilience Act (Regulation (EU) 2024/2847) per product, replacing Excel lists: product inventory, CRA scope check and classification, measure catalog with answers and evidence, compliance dashboard, and tracking of the legal reporting deadlines.

## Where things are

| Path | What |
|---|---|
| `docs/requirements.md` | **Start here.** What v1 must do: scope, modules F-1…F-8, CRA facts, rules, data-model decisions, tech stack, acceptance criteria |
| `docs/anforderungen.md` | Original requirements A-xx and user stories US-xx as text (German). Requirement and story IDs in code and commits refer to this file |
| `docs/design.md` | Visual design: palette, shapes, components, dashboard layout |
| `docs/sources/cra_assistant_v2.dbml` | Data model – **source of truth** for the database schema |
| `docs/sources/` | Original input files, never edit them. The user stories CSV is Windows-1252 encoded; prefer `docs/anforderungen.md` |
| `docs/plans/` | Implementation plans, one per session (`README.md` has order, dependencies and status). Work on one plan at a time |
| `app/` | The application code |

## Rules that always apply

- **UI language is German.** All UI strings go through the translation files (`messages/de.json`), never hardcoded.
- **Tenant isolation:** every query is filtered by the `mandant_id` from the session, never from request input. A user must never see another tenant's data.
- **The tool never submits reports to authorities.** It prepares text and deadlines; a human files via the ENISA Single Reporting Platform.
- **No legal advice:** scope results and classes are suggestions; show the disclaimer where results appear. Content from the regulation shows its reference (*Fundstelle*) and date (*Stand*).
- **Follow the DBML** for tables, columns and open questions. Keep the German table and column names. No schema additions in v1 without asking.
- **Persons and accounts are separate:** a product owner is a `person` and needs no login.
- **Design:** use the tokens and shared components from `docs/design.md`; pages don't define their own colors or shapes.
- Reference requirement/story IDs (A-xx, US-xx) in comments where logic implements a specific requirement.

## Stack

Next.js (App Router, TypeScript) · Tailwind CSS + shadcn/ui · Drizzle ORM · PostgreSQL (PGlite locally) · Auth.js · next-intl · Recharts · Zod · Vitest · Playwright.

## Commands

*To be filled in once the app is scaffolded (install, dev server, migrate, seed, tests).*

## Status

- Docs written; app not yet scaffolded.
- Git is installed and the repo is pushed to `git@github.com:vanessaBue81/CRA-Assistant-v1.git` (branch `main`).
- Prerequisite still missing on the dev machine: Node.js LTS.
