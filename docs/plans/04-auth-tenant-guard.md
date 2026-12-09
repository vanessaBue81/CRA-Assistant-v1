# 04 – Auth, tenant guard, roles

**Module:** F-1 (with the permission core of F-8) · **Depends on:** 02, 03 (and the Supabase decision) · **Result:** login, a session carrying `mandant_id`, and a service-layer guard that makes cross-tenant access impossible by construction.

## Read first
- `CLAUDE.md` (rules on tenant isolation, persons vs. accounts), `docs/requirements.md` sections 4 (R-5, R-6, R-7), 5.1 (F-1, F-8), `docs/sources/cra_assistant_v2.dbml` group 2, `docs/plans/02-notes.md`

## Scope
Authentication, session, tenant guard, role and scope checks. User administration UI is plan 12; the login page is here.

## Steps
1. **Auth:** Auth.js with a credentials provider for development, OIDC/SSO-ready (SSO itself is out of scope). Passwords hashed with a modern algorithm (argon2id or bcrypt; state the choice). Login page in `(auth)/login`, German via translations once plan 05 exists (until then keys in `messages/de.json`).
2. **Session:** contains user account id, `mandant_id`, role, scope. `mandant_id` comes **only** from the session.
3. **Persons vs. accounts:** a `person` can exist without `benutzerkonto`; only accounts log in.
4. **Tenant guard** in `src/lib/tenant.ts` (and `src/lib/auth/`): the only way services get a database handle is through a function that requires the session and returns queries already scoped to `mandant_id`. No service accepts `mandant_id` from request input. Make the unsafe path hard (types, naming, lint rule or code review checklist).
5. **Role and scope checks** in the service layer: roles Compliance Manager, Produktverantwortlicher, Security Champion, Nur-Lesen; scope all / product group / cluster / product (A-90, A-91, A-93). Provide `can(session, action, resource)` helpers, used by every service later.
6. **Route protection:** middleware or layout redirects unauthenticated users to login.
7. **Optional safety net:** if the Supabase/RLS decision calls for it, add RLS policies as a second layer; the service layer stays the primary protection.
8. **Operator content rule (R-6):** operator accounts cannot read tenant content; document how this is enforced.

## Tests (priority)
- User of tenant A cannot read, update or delete any row of tenant B through any service built so far (write a reusable test helper that other plans extend).
- `mandant_id` passed in a request body or URL is ignored.
- Role and scope matrix: Nur-Lesen cannot write; Produktverantwortlicher only in own scope; Compliance Manager sees all.
- Unauthenticated request is redirected.

## Done when
- Demo accounts from the seed can log in and see the placeholder app; wrong password fails.
- All tests above pass; `lint`, `typecheck`, `build` pass.
- `CLAUDE.md` mentions how services must obtain the tenant-scoped handle.

## Out of scope
User admin screens (12), SSO, password reset by e-mail.
