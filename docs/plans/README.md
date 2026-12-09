# Implementation plans

One plan per session. Each file is self-contained: goal, what to read, steps, and a definition of done. The scope comes from `../requirements.md` (module F-1 … F-8); these files only split it into session-sized pieces.

## How to use a plan

Start a session (plan mode first if you want to review), then:

> Implement `docs/plans/NN-name.md`. Read the files it lists under "Read first". Stay inside its scope. When done, tick it in `docs/plans/README.md`, update CLAUDE.md where the plan says so, and commit.

Rules for every session:
- One plan per session. If something is missing from an earlier plan, flag it instead of silently doing that work.
- Follow the rules in `CLAUDE.md` (German UI via `messages/de.json`, tenant isolation, DBML as schema source, design tokens, no schema additions without asking).
- One commit per step, or per plan if small. Don't push to `main` without asking.
- A plan is done only when its "Done when" checks pass and were actually run.

## Order and status

| Done | # | Plan | Module | Depends on |
|---|---|---|---|---|
| [ ] | 00 | [Project setup](00-project-setup.md) | F-1 | – |
| [ ] | 01 | [Design system](01-design-system.md) | F-1 | 00 |
| [ ] | 02 | [Database schema](02-database-schema.md) | F-1 | 00 |
| [ ] | 03 | [Seed data](03-seed-data.md) | F-1 | 02 |
| [ ] | 04 | [Auth, tenant guard, roles](04-auth-tenant-guard.md) | F-1 / F-8 | 02, 03 |
| [ ] | 05 | [App shell and i18n](05-app-shell-i18n.md) | F-1 | 01, 04 |
| [ ] | 06 | [Products and groups](06-products-groups.md) | F-2 | 03, 05 |
| [ ] | 07 | [Scope check and classification](07-scope-check-classification.md) | F-3 | 06 |
| [ ] | 08 | [Requirements and measure catalog](08-requirements-measure-catalog.md) | F-4 | 05, 03 |
| [ ] | 09 | [Answers and evidence](09-answers-evidence.md) | F-5 | 06, 08 |
| [ ] | 10 | [Dashboard](10-dashboard.md) | F-6 | 09 |
| [ ] | 11 | [Reports and deadlines](11-reports-deadlines.md) | F-7 | 06, 05 |
| [ ] | 12 | [Roles and user administration](12-roles-user-admin.md) | F-8 | 04, 05 |
| [ ] | 13 | [End-to-end and acceptance](13-e2e-acceptance.md) | – | all |

Parallel after 00: 01 and 02. Parallel after 06: 07, 08 and 11. Do not run two plans in parallel that touch the same files.

## Open decision before plan 02

**Supabase.** The written stack is PostgreSQL (PGlite locally), Drizzle and Auth.js. Options:
- A) Supabase only as hosted PostgreSQL, keeping Drizzle and Auth.js. Tenant isolation in the service layer; optionally RLS as a second safety net.
- B) Supabase Auth plus Row Level Security as main tenant isolation (replaces Auth.js; changes the stack).
- C) No Supabase.

Plans 00 and 01 work with any of these. Decide before 02 and 04 and record the decision in `CLAUDE.md` (Stack) and `requirements.md` (section 8). Until decided, plans assume the written stack (C, with A as a drop-in for hosting).
