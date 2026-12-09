# 05 – App shell and i18n

**Module:** F-1 · **Depends on:** 01, 04 · **Result:** the logged-in app frame (sidebar, header, breadcrumb) with German translations wired up.

## Read first
- `CLAUDE.md`, `docs/design.md` sections 3 and 5, `docs/requirements.md` section 5.1 (F-1)

## Steps
1. **next-intl:** `[locale]` routing, German default, `messages/de.json` structured by area (`common`, `nav`, `auth`, `produkte`, …). Move the layout and page under `src/app/[locale]/`.
2. **No hardcoded UI strings.** Add a check (lint rule or test that scans components) so new hardcoded strings fail CI.
3. **App shell** in `(app)/layout.tsx`: canvas, sidebar (logo, nav items with icon and label, active pill, *Hilfe*, *Abmelden*), header (greeting with user name, search and notification icon buttons as placeholders, user chip), breadcrumb.
4. **Navigation items** match the routes: Dashboard, Produkte, Maßnahmen, Anforderungen, Meldungen, Einstellungen. Items the user's role may not see are hidden (use `can()` from plan 04).
5. **Placeholder pages** for each route with a title and an empty state.
6. **Disclaimer component** (`components/ui` or `components/`): the standard "keine Rechtsberatung" text, reused wherever results appear (R-2); the text is a translation key.
7. Responsive down to a tablet width; keyboard navigation works in the sidebar.

## Done when
- Log in as each demo role: correct nav items visible, breadcrumb correct, logout works.
- A test fails when a component contains a hardcoded user-visible string.
- Visual check against the dashboard reference (screenshot comparison noted in the PR).
- `lint`, `typecheck`, `build`, `test`, e2e smoke pass.

## Out of scope
Content of the pages (06+), dark mode, notifications.
