# 12 – Roles and user administration (F-8)

**Requirements:** A-90, A-91, A-93, A-94 · **Depends on:** 04, 05 (best after 06)

## Read first
- `CLAUDE.md`, `docs/requirements.md` section 5.1 (F-8) and 7 (product owner role), DBML group 2 (`benutzerkonto`, `benutzergruppe`, `benutzergruppe_mitglied`, `rolle`, `berechtigung`, `person`)
- `docs/plans/02-notes.md` (e.g. exactly one recipient in `berechtigung`)

## Scope
Admin screens for users, roles and scopes inside a tenant. The permission core already exists from plan 04; this plan adds the UI and finishes the rules.

## Steps
1. **User list and editor** under `einstellungen/`: create account, link to a `person` (optional), assign role and scope (all / product group / cluster / product), deactivate.
2. **User groups** (A-94): group users, grant access to products or groups as a group (`berechtigung` has exactly one recipient: user or group).
3. **Rights on measures** (A-93): new measures by Security Champion; whether a measure applies to a product set by the Produktverantwortlicher; tenant-wide measures only by the Compliance Manager. Verify the checks from plan 04 cover these.
4. **Product owner suggestion** (v1 decision): a person set as product owner may be suggested for the matching role; no automatic account creation.
5. Guard rails: the last Compliance Manager cannot be removed or deactivated.

## Tests
- Role × scope × action matrix across services from plans 06, 08, 09, 11.
- A person without account can be product owner and never logs in.
- A user cannot grant rights above their own role or outside their scope.
- Tenant isolation for accounts and groups.

## Done when
- Admin can create users per role and each role sees and may do exactly what A-91/A-93 describe.
- `lint`, `typecheck`, `build`, `test` pass.

## Out of scope
SSO group mapping (v2), operator admin UI, tenant branding.
