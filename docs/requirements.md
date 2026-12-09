# CRA Assistant v1 – Requirements

> Location: `cra_assistant_v1/docs/requirements.md`. Paths to documents are relative to `docs/`; paths to code are relative to `app/`.
>
> Project layout:
> ```
> cra_assistant_v1/
>   CLAUDE.md
>   docs/
>     requirements.md      this file – what v1 must do
>     anforderungen.md     text version of the original requirements document (German)
>     design.md            visual design
>     sources/             original input files, kept unchanged
>   app/                   the code
> ```

## 1. Purpose

Companies currently track their obligations under the **Cyber Resilience Act** (CRA, Regulation (EU) 2024/2847) in Excel.
The CRA Assistant replaces this with a multi-tenant web app. Each tenant (*Mandant*) can:

- manage its products and product groups,
- check per product whether the CRA applies and in which class it falls,
- work through a measure catalog mapped to the CRA requirements (Annex I) and store evidence,
- see the compliance status on a dashboard,
- track the legal reporting deadlines for actively exploited vulnerabilities and severe incidents.

Target audience: companies of any size that manufacture, import or sell products with digital elements under their own brand.
Inside a company: product owners, CRA/compliance managers, security champions, purchasing and sales.

## 2. Source material

| File (relative to `docs/`) | Content |
|---|---|
| `anforderungen.md` | Text version of the requirements document: A-xx by theme and priority, framework rules, open questions, all 53 user stories with their A-xx mapping. **Read this instead of the HTML.** |
| `archive/anforderungen/cra-assistant-anforderungen.html` | Archived original of the requirements document (styled HTML, plus its build script). Fully covered by `anforderungen.md`; not needed for work |
| `sources/User_Stories_CRA_Assistant(User Stories).csv` | Original user stories (Windows-1252 encoded) – same content as the appendix of `anforderungen.md` |
| `sources/cra_assistant_v2.dbml` | Data model: ~60 tables, PostgreSQL, German names, references A-xx/US-xx (overview PDF/JPG alongside) |
| `design.md` | Visual design, color palette, components |
| `sources/design-reference/` | Dashboard screenshot and color palette the design is based on |

The DBML data model is the **source of truth** for v1.

## 3. CRA background the app encodes

*Status: research as of December 2026. Orientation only, not legal advice.*

### 3.1 Scope
- The CRA applies to **products with digital elements** whose intended or foreseeable use includes a direct or indirect data connection to a device or network.
- This covers **hardware and standalone software** placed on the EU market (installable apps, firmware, desktop software). It is **not limited to physical products**.
- **SaaS** is generally out of scope. Exception: **remote data processing**, if all three conditions hold:
  1. the processing happens remotely,
  2. without it the product could not perform one of its functions,
  3. it was developed by the manufacturer or under its responsibility (e.g. the cloud backend of a smart-home device).
- Browser-only B2B SaaS without an installed component is generally out of scope.
- Reference: Commission guidance C/2026/6013 (adopted 27.07.2026, published in the Official Journal on 17.11.2026). Not binding, but applied by authorities.
- **Excluded:** medical devices, motor vehicles, aviation, marine equipment, national security/defence, non-commercial open source (open-source stewards have light duties).

### 3.2 Classes
| Class | Source | Conformity assessment |
|---|---|---|
| Standard | everything not listed | self-assessment |
| Important I | Annex III | self-assessment only with a harmonised standard, otherwise notified body |
| Important II | Annex III | notified body |
| Critical | Annex IV | like Important II, certification may become mandatory |

The requirements of Annex I (Part I: security properties of the product; Part II: vulnerability handling) are **the same for all classes**. The class only changes who assesses conformity.

### 3.3 Reporting duty (Art. 14) – applies since 11.09.2026
Reports are filed via the **ENISA Single Reporting Platform** (live since 11.09.2026). They go to the CSIRT designated as coordinator in the member state of the manufacturer's main establishment, and to ENISA.

| Stage | Actively exploited vulnerability | Severe incident |
|---|---|---|
| Early warning | 24 h after becoming aware | 24 h after becoming aware |
| Notification | 72 h after becoming aware | 72 h after becoming aware |
| Final report | ≤ 14 days after a fix is available | ≤ 1 month after the notification |

Affected users must also be informed. **The tool never submits a report itself**; a human files it.

### 3.4 Other dates and duties
- 11.06.2026: provisions on notified bodies apply.
- 11.12.2027: all other obligations apply (CE marking, technical documentation, EU declaration of conformity, SBOM, support period of at least 5 years, documentation kept for 10 years).
- Fines up to €15 million or 2.5 % of worldwide annual turnover.

## 4. Framework rules (apply to everything)

| ID | Rule |
|---|---|
| R-1 | The tool does not report anything to authorities. It prepares; a human submits. |
| R-2 | No legal advice. Scope result and class are suggestions; the manufacturer decides. A disclaimer is visible where results are shown. |
| R-3 | No promise of conformity. The measure catalog is guidance, not proof. |
| R-4 | Content taken from the regulation shows its reference (*Fundstelle*) and date (*Stand*). |
| R-5 | Tenant data is strictly separated. Every query is filtered by the tenant from the session, never from user input. |
| R-6 | The platform operator does not see tenant content. |
| R-7 | Persons (master data, e.g. product owner) and user accounts are separate. A person needs no login. |
| R-8 | The UI is German. All texts live in translation files so other languages can be added later. |

## 5. Scope of v1

v1 = **Priority 1** of the requirements document **plus the reporting deadlines** (Priority 3, because the duty already applies).

### 5.1 In scope

| # | Module | Requirements | Description |
|---|---|---|---|
| F-1 | Foundation | – | Project setup, design tokens, i18n, database schema + migrations, seed data, login, tenant/role guard, app shell (sidebar, header, breadcrumb). |
| F-2 | Products & groups | A-01, A-02, A-04, A-05, A-08, A-21, A-22, A-23 | Product list with filters (group, class, scope, status, owner); create wizard (from scratch / from template / replicate existing product); product detail with tabs *Übersicht · Einstufung · Maßnahmen · Nachweise · Versionen*; manage product groups and persons. |
| F-3 | Scope check & classification | A-12, A-13, A-15 | Guided questionnaire (see 5.2) → `cra_pflichtig` / `nicht_pflichtig` / `pruefen` with reasoning and references. Then class step: searchable Annex III/IV entry → class suggested → manufacturer confirms. Every run is stored in `produkteinstufung` (history). |
| F-4 | Requirements & measure catalog | A-24, A-34, A-35, A-36, A-37, A-38, A-44 | Annex I Part I/II as a readable catalog (wording, reference, date). Seeded starter catalog of ~20 measures (secure development lifecycle, SBOM, vulnerability disclosure policy, security updates, secure default configuration, access control, encryption, logging, support period, …) with levels (*Ausprägungen*) and checklist items (*Prüfpunkte*) tagged by development phase. Tenants can add own measures, set where they apply, and deactivate deactivatable ones. |
| F-5 | Answers & evidence | A-30, A-31, A-33, A-39, A-40, A-41, A-45, A-86 | Per product, measures grouped by category: answer *Ja / Nein / Unbekannt*; checklist on "Ja"; processing status and effectiveness as separate fields; evidence as text or file. Answers on tenant, group or product level; lower levels inherit and may override (with visible indicator). Tab "Alle Nachweise" per product. |
| F-6 | Dashboard | A-27, A-47, A-48, A-49, A-50, A-55 | KPI cards (products in scope, % fulfilled, open items, running deadlines); fulfilment by requirement and by class; products per class; status per product group and per owner; open-items table; countdown to 11.12.2027; read-only view for role *Nur-Lesen*. |
| F-7 | Reports & deadlines | A-75, A-77, A-78, A-79, A-80 | Wizard "Meldung vorbereiten" (type, product, CVE or incident, time of awareness) → three deadlines with live countdown and status (*offen / fällig / überfällig / eingereicht*); structured report text per stage ready to copy; link to the ENISA platform; record what was submitted, when and by whom, plus optional confirmation upload. Banner on the dashboard while a deadline runs. Explainer page "Wer muss was wann melden". |
| F-8 | Roles & access | A-90, A-91, A-93, A-94 | Roles *Compliance Manager, Produktverantwortlicher, Security Champion, Nur-Lesen*, each with a scope (all / product group / cluster / product). Permission checks in the service layer. Simple user administration. |

### 5.2 Scope-check questionnaire (F-3)
1. Does the product contain digital elements and have a direct or indirect data connection to a device or network?
2. Is it made available on the EU market in the course of a commercial activity?
3. Does it fall under an excluded sector (medical, vehicles, aviation, marine, defence) or is it non-commercial open source?
4. Is it a pure online service without a local component? If yes: does it meet all three conditions of remote data processing for another product? (recorded via `fernverarbeitung`)

Result + reasoning are written to `produkt.geltung_begruendung` and `produkteinstufung`.

### 5.3 Out of scope for v1 (later phases)
Suppliers and supplier questionnaires (P2), SBOM and vulnerability monitoring, threat models, risk assessment, CE documents, SSO, data export/import, tenant branding (logo/colors), operator admin UI, e-mail/chat notifications, implementation plan/campaigns, gap-analysis questionnaire.
The database tables for these exist from the start; only the UI is deferred.

## 6. Data model

- Translate the DBML **1:1** into the ORM schema. Keep the German table and column names so everything stays traceable to A-xx / US-xx.
- Create **all** tables in v1, build UI only for the modules in 5.1.
- Enforce the DBML *Regel* notes as database CHECK constraints where possible (e.g. exactly one recipient in `berechtigung`, exactly one reference in `nachweis`, `NULLS NOT DISTINCT` unique indexes), otherwise in validation/service code.
- **No schema additions in v1.** Workarounds within the DBML:
  - Scope-check answers are stored as text in `geltung_begruendung` / `produkteinstufung.begruendung`.
  - Final-report deadline (`frist.stufe = abschluss`) is pre-filled from `meldung.kenntnis_am` (incident: 72 h + 1 month; vulnerability: provisional, user adjusts once a fix is available, with a hint in the UI).
  - Coordinating CSIRT and the duty to inform users are shown as guidance text, not stored.
- Candidates for later additions: `meldung.csirt_land`, `meldung.fix_verfuegbar_am`, `meldung.nutzer_informiert_am`, structured scope-check answers.

### Seed data
Classes (`klasse`), Annex III/IV entries (`eintrag`), requirement categories and Annex I paragraphs (`kategorie`, `paragraph`), the starter measure catalog (`massnahmenkatalog_version`, `massnahme`, `massnahme_paragraph`, `massnahme_klasse`, `auspraegung`, `pruefpunkt`), system roles (`rolle`), product templates (`produktvorlage`) and one demo tenant with sample products.

## 7. Open questions from the requirements document

For v1, follow the DBML wherever it answers an open question:

| Question | v1 decision (per DBML) |
|---|---|
| Replicate (A-08) | Both: copy of an own product and creation from a template |
| Binding level per class (A-41) | Every measure is *muss* in every class |
| Status vs. effectiveness (A-45) | Two separate fields |
| Direct submission (A-79) | No – prepare, copy, link only |
| Product owner role (A-91) | Person (master data) and account role are separate; tool may suggest the role |

Remaining open questions are revisited after v1.

## 8. Technology

| Area | Choice |
|---|---|
| Framework | Next.js (App Router, TypeScript, Server Actions) |
| Styling | Tailwind CSS, shadcn/ui (Radix) restyled to the design below |
| Database | PostgreSQL in production; PGlite (embedded Postgres, no Docker) for local development |
| ORM | Drizzle ORM + drizzle-kit migrations |
| Auth | Auth.js – credentials for development, OIDC/SSO-ready for later |
| i18n | next-intl, German default |
| Charts | Recharts |
| Validation | Zod |
| Tests | Vitest (unit), Playwright (end-to-end) |

Prerequisites on the development machine: Node.js LTS and git.

### Suggested code structure (inside `cra_assistant_v1/app/`)
```
src/
  app/[locale]/(auth)/login
  app/[locale]/(app)/          app shell
    dashboard/
    produkte/  [id]/  neu/
    massnahmen/
    anforderungen/
    meldungen/ [id]/  neu/
    einstellungen/             groups, clusters, persons, users & roles
  db/schema/                   one file per DBML table group (1–9)
  db/seed/
  lib/cra/scope.ts             scope-check rules (pure functions)
  lib/cra/classification.ts    Annex III/IV entry → class
  lib/cra/deadlines.ts         24 h / 72 h / final-report calculation + status
  lib/cra/status.ts            effective answer per product (tenant → group → product)
  lib/auth/, lib/tenant.ts     session, role and scope checks
  components/ui/               shared UI components
messages/de.json
storage/                       uploaded evidence files (behind an abstraction)
```

## 9. Design

See **`design.md`**: layout and shapes from the dashboard reference, the project color palette (petrol `#014550`, teal `#32A09F`, slate `#464E5B`, sage `#97BFB6`, white), status colors, typography, dashboard layout and component rules.

## 10. Acceptance and verification

- A fresh local database can be migrated and seeded without errors.
- Unit tests for the CRA logic:
  - Router → in scope, class Important I.
  - Browser-only SaaS → out of scope.
  - Mobile app with required cloud backend → in scope, backend included as remote data processing.
  - Medical device → out of scope.
  - Deadlines for both report types, including the final-report rule.
  - Inheritance of answers tenant → group → product, including product overrides.
- Tenant isolation: a user of tenant A cannot read any data of tenant B through any service.
- End-to-end flow: log in → create product → scope check → classify → answer three measures with evidence → dashboard shows the new percentage → prepare a report → three deadlines are shown → mark the early warning as submitted.
- Visual check of dashboard, product detail and report screens against the design reference.
