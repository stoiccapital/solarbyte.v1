# Mock UI Design Rules
> Paste this as context in Cursor before generating any mock UI component.
> These rules apply to every mock UI regardless of product, vertical, or feature.

---

## Core Principle

A mock UI must look like a real product screenshot — not a wireframe, not a template, not a demo.
The goal is to make the viewer think: "this product exists and someone built it."

---

## Token Rule

- All colors reference the `t` token object from `getMockTokens` — never hardcoded inline
- All visible strings reference the `copy[locale]` object — never hardcoded inline
- No Tailwind color class may appear outside the `t` object or `copy` object

---

## Language

- Every mock accepts a `locale: 'de' | 'en'` prop
- Default locale: `'de'`
- All visible strings defined in a single object at the top: `const copy = { de: {...}, en: {...} }`
- Every label, header, status, and data string references `copy[locale]`
- Numbers, dates, and proper names do not need translation

---

## Canvas

- Outer container background: `t.bg` only — no other background class on the outer container
- Every mock lives inside `MockShell` — no exceptions
- `overflow-hidden` on the outer container — always
- No decorative elements — no abstract shapes, no illustrations

---

## Typography

- Font size — headers: `text-sm`
- Font size — labels: `text-xs`
- Font size — values: `text-sm font-semibold`
- Font size — muted: `text-xs` with `t.faint`
- Font weight — bold: only on values and headings — never decorative
- Text alignment: `text-left` on every element — no exceptions inside mock UIs

---

## Cards

- Border: `border` + `t.border` — always present
- Shadow: `shadow-sm` only — never `shadow-md`, `shadow-lg`, or `shadow-xl`
- Border radius: `rounded-lg` only — never `rounded-sm`, `rounded-xl`, or `rounded-2xl`
- Padding: `p-4` minimum on all cards
- Background: `t.panel`
- Maximum nesting depth: one card inside MockShell — never a card inside a card inside MockShell

---

## Tables

- Maximum 3 columns — no exceptions
- Column widths: equal — `w-1/3` on every column via `<colgroup>` — no custom widths
- `table-layout: fixed` on every `<table>` — always
- Row height: `py-2` on every `<td>` and `<th>` — no exceptions
- Headers: `text-left` — always, no exceptions
- Text cells: `text-left`
- Numeric cells: `text-right`
- Alternating row shading: `bg-white` on odd rows, `bg-gray-50` on even rows
- No borders between rows — shading only
- No vertical borders between columns — never
- Table element: w-auto — never w-full
- Wrapper div: className="w-full flex justify-start"
- Numeric and badge columns: style={{ width: '1px', whiteSpace: 'nowrap' }} on every th and td
- Text columns: no width constraint — sizes to content naturally
- table-layout: auto — always

---

## Text Truncation

- Every `<td>`, `<th>`, and any `<p>` or `<span>` that could overflow must have: `whitespace-nowrap overflow-hidden text-ellipsis`
- No text element may wrap to a second line — ever
- If a value is too long: shorten the data, not the rule

---

## Status Badges

- Every status is a badge — never raw text
- Shape: `rounded-full`
- Size: `px-2 py-0.5 text-xs font-medium`
- Four states only:
  - Positive: `bg-green-100 text-green-800`
  - Warning: `bg-amber-100 text-amber-800`
  - Negative: `bg-red-100 text-red-700`
  - Neutral: `bg-gray-100 text-gray-600`
- No icons inside badges — text only
- Maximum one badge per cell

---

## Buttons (inside mock UI only)

- Primary: `bg-gray-900 text-white px-3 py-1 rounded-lg text-xs font-medium`
- Secondary: `bg-white border border-gray-300 text-gray-700 px-3 py-1 rounded-lg text-xs`
- Ghost: `text-gray-400 text-xs px-2 py-1`
- Maximum one primary button per mock UI
- Labels: one to three words only
- No icons inside buttons

---

## Container and Sizing

- Height: `min-h-[200px] md:h-[280px]` — always, never auto height
- Width: `w-full` — always, never fixed pixel width
- Overflow: `overflow-hidden` on the outer container — always
- Padding: `px-6 py-6 md:px-8 md:py-8` — always, consistent across all mocks
- If content overflows: remove rows or fields — never expand the container

---

## Multi-Column Layouts

- Maximum 2 columns — never 3
- Column widths: `grid-cols-2` with equal halves — never `minmax`, never implicit width
- Mobile: `grid-cols-1` — always collapse below `md`
- Every column: `overflow-hidden min-w-0` — always
- No scrollable columns inside a mock — ever

---

## Stat Rows

- Maximum 3 stats per row
- Each stat: one value only — never stacked label + value
- All stats on one line — `whitespace-nowrap overflow-hidden text-ellipsis` on every stat
- Font: `font-mono text-xs t.muted`
- Separator: `·` between stats

---

## Footer Rows

- Maximum 3 items — equal width via `grid-cols-3`
- Font: `text-xs t.faint`
- Every item: `whitespace-nowrap overflow-hidden text-ellipsis` — always
- No item may wrap to a second line — ever

---

## Density

- Maximum 5 rows in any table or list
- Minimum 3 rows in any table or list
- No empty space larger than `gap-3` between elements

---

## What Never Appears in a Mock UI

- Gradients
- `shadow-md`, `shadow-lg`, `shadow-xl`
- Colorful section backgrounds
- Decorative illustrations or icons
- Avatar images or photo placeholders
- Progress bars unless the feature is literally about progress
- Charts unless the feature is literally about analytics
- Animations or transitions (`animate-` classes except `animate-pulse` on live indicators)
- More than one accent color
- `rounded-xl`, `rounded-2xl`, `rounded-3xl` on cards
- Scrollable containers inside a mock
- Auto height on the outer container
- Hardcoded color values outside the `t` token object
- Hardcoded strings outside the `copy[locale]` object