# CRA Assistant – Design

> Single source for the visual design. Paths are relative to `docs/`.
> References: dashboard screenshot `sources/design-reference/dashboard-reference.png` and the palette `sources/design-reference/color-palette/color-palette.png`.

## 1. Direction

Follow the **shapes and contrast** of the dashboard reference (white canvas, large rounded outlined cards, pill-shaped controls, strong black-on-white text), but use the **project's own color palette** instead of the reference's purple.
The audience is businesses: the UI must stay calm, readable and data-first. No glass or blur effects.

## 2. Color palette

| Token | Hex | Use |
|---|---|---|
| `surface` | `#FFFFFF` | canvas, cards |
| `primary` | `#014550` (deep petrol) | primary buttons, active navigation pill, accent headings, links |
| `accent` | `#32A09F` (teal) | chart series 1, progress fills, focus rings, icons – **not** for small text (contrast ~3:1 on white) |
| `ink-muted` | `#464E5B` (slate) | secondary text, dark chart series, hover outlines |
| `tint` | `#97BFB6` (sage) | chart series 2, badges; lightened for sidebar, table header and page background |

Derived tones (lightened `tint`/`accent` for backgrounds, borders) are defined once as CSS variables next to these tokens.

### Status colors
Kept separate from the palette so they don't blend with the teal:

| Status | Color | Always with |
|---|---|---|
| fulfilled / *erfüllt* | petrol / teal | check icon |
| open, due / *offen, fällig* | amber | clock icon |
| overdue, not fulfilled / *überfällig, nicht erfüllt* | red | warning icon |

Never use color alone to carry meaning; always pair it with an icon or label.

## 3. Layout and shapes

- **Canvas:** the app sits in a large rounded white canvas (~32 px radius) on a lightly tinted page background.
- **Sidebar:** pale tint background; logo at the top; navigation items with icon + label; active item as a filled pill in `primary`; *Hilfe* and *Abmelden* at the bottom; light/dark toggle pill (dark mode later).
- **Header:** large bold greeting ("Willkommen zurück, …") with a muted subline; round outlined icon buttons (search, notifications with count badge); user chip as a pill.
- **Toolbar row:** outlined pill filters on the left (period, product group, class); outlined secondary pill and filled primary pill ("+ Produkt anlegen") on the right.
- **Cards:** white, 1 px light border, ~24 px radius, no heavy shadows; title top left, round outlined ↗ button top right linking to the detail page.
- **KPI cards:** large bold number with a muted secondary part; small tinted pill showing the trend.
- **Tables:** tinted rounded header row with uppercase labels in the accent color; airy rows with thin dividers.
- **Progress & charts:** thick pill progress bars with the % label inside; donut chart with the total in the center; rounded bar charts with a pill tooltip.

## 4. Typography

- Geometric sans-serif: **Plus Jakarta Sans**, Inter as fallback.
- Strong black-on-white for primary text, `ink-muted` for secondary text.
- Large, bold numbers in KPI cards; generous spacing.

## 5. Dashboard layout

| Row | Content |
|---|---|
| 1 | Four KPI cards: products in scope, % fulfilled, open items, running deadlines |
| 2 | Wide bar chart "Erfüllung je Anforderung / Klasse" · donut "Produkte je Klasse" |
| 3 | Table "Offene Punkte" · progress-pill card "Stand je Produktgruppe" |

A banner above row 1 appears while a reporting deadline is running.

## 6. Implementation rules

- All colors, radii and font settings are CSS variables in the Tailwind theme (`globals.css`), so tenant branding (A-102) and dark mode can override them later.
- All shared components live in `components/ui/`: Card, StatCard, PillButton, IconButton, PillFilter, DataTable, ProgressPill, DonutChart, StatusBadge. Pages don't define their own colors or shapes.
- Accessibility: WCAG AA contrast for text, visible focus rings (`accent`), keyboard navigation for all controls.

## 7. Open points

- Dark mode palette.
- Logo / product name styling.
- Further design preferences to be added here.
