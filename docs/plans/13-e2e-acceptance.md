# 13 – End-to-end and acceptance

**Depends on:** all earlier plans · **Result:** the acceptance criteria of `requirements.md` section 10 are verified and recorded.

## Read first
- `CLAUDE.md`, `docs/requirements.md` section 10, `docs/design.md`, the design reference images

## Steps
1. **Fresh database check:** migrate and seed from empty without errors, twice.
2. **Unit-test checklist:** confirm each item from requirements.md section 10 has a test (router, browser-only SaaS, mobile app with cloud backend, medical device, deadlines for both report types, answer inheritance). Add what is missing.
3. **Tenant isolation suite:** one test that iterates over every service and checks that tenant A cannot read or write tenant B data. Add any service missing from the iteration.
4. **End-to-end flow (Playwright):** log in → create product → scope check → classify → answer three measures with evidence → dashboard shows the new percentage → prepare a report → three deadlines shown → mark early warning as submitted.
5. **Visual check:** dashboard, product detail and report screens against the design reference; note deviations in a short list.
6. **Rules audit:** grep for hardcoded UI strings, for any code path that sends data to authorities, for queries not scoped by tenant, for colors or radii defined outside tokens.
7. Write `docs/plans/13-report.md` with pass/fail per criterion and open issues.

## Done when
- Every acceptance criterion is marked pass with evidence, or listed as an open issue with a reason.
- CI-equivalent run passes: `lint`, `typecheck`, `build`, `test`, `test:e2e`.
- `CLAUDE.md` Status updated to the real state.
