# 00 – Project setup

**Module:** F-1 Foundation · **Depends on:** nothing · **Result:** an empty but fully wired app in `app/` that builds, lints, type-checks and runs a smoke test, with all folders and config in place.

## Read first
- `CLAUDE.md`, `docs/requirements.md` section 8 (Technology and suggested code structure)

## Scope
Create the project skeleton, install dependencies, add configuration and tooling, create the folder structure. **No** database tables, no pages beyond a placeholder, no real styling (plan 01), no auth (plan 04).

## Steps

### 1. Check the environment
- Node.js version: use the current LTS. Pin it in `app/.nvmrc` and `engines` in `package.json`. Package manager: npm (keep one lockfile, `package-lock.json`).
- Confirm `git status` is clean and you are on a feature branch, not `main`.

### 2. Create the Next.js app in `app/`
From the project root, run create-next-app into `app/` with: TypeScript, ESLint, Tailwind CSS, App Router, `src/` directory, import alias `@/*`, npm. Say no to Turbopack-specific customization unless it is the default. Delete the demo page content and demo assets. Keep the generated `layout.tsx`, `page.tsx` and `globals.css` as placeholders.

### 3. Install dependencies
Check the current stable version of each before installing and note any major-version surprises. Install in this order.

Runtime:

| Package | Why |
|---|---|
| `next-intl` | German UI strings, `messages/de.json` |
| `zod` | validation |
| `drizzle-orm` | ORM |
| `@electric-sql/pglite` | embedded Postgres for local dev and tests, no Docker |
| `postgres` (or `pg`; pick one and say why) | production Postgres driver |
| `next-auth` (Auth.js, v5) | login; final choice depends on the Supabase decision in `plans/README.md` |
| `recharts` | dashboard charts |
| `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react` | shadcn/ui building blocks and icons |

Dev:

| Package | Why |
|---|---|
| `drizzle-kit` | migrations |
| `vitest`, `@vitest/coverage-v8`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom` | unit and component tests |
| `@playwright/test` | end-to-end tests |
| `prettier`, `prettier-plugin-tailwindcss` | formatting |
| `tsx` | run seed and utility scripts |

Then:
- `npx shadcn@latest init` (base color neutral; tokens are replaced in plan 01). Do **not** add components yet.
- `npx playwright install --with-deps chromium` (only Chromium).
- Do not install anything not on these lists. If something seems needed, add it to this plan's notes and ask.

Flag in your summary: anything deprecated, any package with a licence other than MIT/Apache/ISC/BSD, and anything that needed `--legacy-peer-deps`.

### 4. Create the folder structure
Inside `app/` (empty folders get a `.gitkeep`):
```
src/
  app/[locale]/(auth)/login/
  app/[locale]/(app)/dashboard/
  app/[locale]/(app)/produkte/
  app/[locale]/(app)/massnahmen/
  app/[locale]/(app)/anforderungen/
  app/[locale]/(app)/meldungen/
  app/[locale]/(app)/einstellungen/
  db/schema/
  db/seed/
  db/migrations/
  lib/cra/
  lib/auth/
  components/ui/
  test/            shared test helpers
messages/de.json   { } for now
storage/           uploaded evidence files (contents git-ignored, keep .gitkeep)
e2e/               Playwright tests
```
Move the generated `layout.tsx` / `page.tsx` under `src/app/[locale]/` only when next-intl routing is added in plan 05. For now keep the generated root app files so the project builds.

### 5. Configuration
- `tsconfig.json`: `strict`, `noUncheckedIndexedAccess`.
- ESLint: Next defaults; add a rule or comment convention forbidding hardcoded user-visible strings is **not** required yet (plan 05).
- `vitest.config.ts`: jsdom environment for components, node for `src/lib` and `src/db`; alias `@`.
- `playwright.config.ts`: Chromium only, `webServer` starting `npm run dev`, base URL localhost.
- `drizzle.config.ts`: schema `src/db/schema`, out `src/db/migrations`, dialect postgresql. No tables yet.
- `.env.example` with the variable names only (`DATABASE_URL`, `AUTH_SECRET`, and anything the Supabase decision adds). Never real values. `.env*` stays git-ignored except `.env.example`.
- `.gitignore` (project root): verify it covers `node_modules`, `.next`, `.env*` (not `.env.example`), `storage/*` (not `.gitkeep`), PGlite data directory, `test-results`, `playwright-report`, coverage. Add what is missing.
- `package.json` scripts: `dev`, `build`, `start`, `lint`, `typecheck` (`tsc --noEmit`), `test`, `test:watch`, `test:e2e`, `format`, `db:generate`, `db:migrate`, `db:seed` (these three may point to placeholders until plan 02/03).

### 6. Smoke tests
- One Vitest test (e.g. a trivial pure function in `src/lib/`) so the test runner is proven.
- One Playwright test that opens `/` and sees the placeholder page.

### 7. Documentation
- Fill in the **Commands** section of `CLAUDE.md` (install, dev, build, lint, typecheck, test, e2e, db scripts) and change **Status** to "App scaffolded (plan 00 done)".
- Update the lines about "prerequisites on the development machine" in `CLAUDE.md` and `docs/requirements.md` section 8 to match the real situation.
- Tick plan 00 in `docs/plans/README.md`.

## Done when (run each, report the result)
- `npm ci` works from a clean checkout of `app/`.
- `npm run lint`, `npm run typecheck`, `npm run build` pass.
- `npm test` passes; `npm run test:e2e` passes.
- `git status` shows no secrets, no `node_modules`, no build output.
- Folder structure matches step 4.

## Out of scope
Tables and migrations (02), seed (03), colors, fonts, components (01), login (04), routing and translations (05).
