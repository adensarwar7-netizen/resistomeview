# Localization conventions

How ResistomeView speaks English and اردو. Read this before touching any user-visible string.

## The two layers

| Layer | What it holds | Where it lives | How it resolves |
| --- | --- | --- | --- |
| Interface dictionary | chrome, labels, buttons, help text | `src/i18n/en.ts` + `src/i18n/ur.ts` | `resolveTree(en, ur, language)` deep-merges the Urdu patch over the English base |
| Data overlays | prose inside curated records | `src/data/ur/*.ts`, keyed by record `id` | `localize` / `localizeWith` merge a per-record patch at read time |

Curated records **stay English at rest**. Identifiers, gene symbols, Latin organism names, URLs,
DOIs, colours, numeric thresholds and classification values are never re-typed into Urdu, so they
cannot drift between languages. Only prose fields are overlaid.

Array overlays merge **position by position** (`src/i18n/core.ts`). A translated list can therefore
never add, drop or reorder an entry. The element counts must match English exactly.

## Using it in a component

```tsx
import { useLanguage } from '../i18n/LanguageContext'

const { s, t, isUrdu, language } = useLanguage()
```

- `s`: the resolved dictionary. `s.pages.genes.title`.
- `t`: placeholder fill: `t(s.tour.stepOf, { current: 2, total: 6 })` for `'Step {current} of {total}'`.
- `isUrdu`: only for genuine typographic exceptions; see below.
- Data records: import accessors from `src/data/localized.ts` (`localizedGenes(language)`,
  `localizedMechanism(id, language)`, …). **Never import `src/data/genes.ts` directly in a page.**

No hardcoded user-visible string may bypass `s`. This includes `aria-label`, `title`,
`placeholder`, `alt`, toast text, and exported report bodies.

## Right-to-left

`LanguageContext` writes `dir` and `lang` on `<html>`. Tailwind's built-in `rtl:` variant and the
rules in `src/index.css` `[dir="rtl"]` blocks do the rest.

- Use **logical** utilities: `ms-`/`me-`, `ps-`/`pe-`, `start-`/`end-`, `border-s`, `text-start`,
  `text-end`. Never `ml-`/`mr-`, `left-`/`right-`, `pl-`/`pr-`, `text-left`/`text-right` for layout.
- Mirror directional glyphs with `rtl:-scale-x-100` (arrows, close icons, chevrons that point
  somewhere) or `rtl:rotate-180`.
- Do **not** mirror things with no direction: charts' numeric axis, gene notation, `MIC ≤ 1`,
  percentages, dates. `science-mono` and `.recharts-wrapper` are already pinned LTR in CSS.
- Latin identifiers embedded in Urdu prose go through `isolate()` from `src/i18n/core.ts`, which
  wraps them in U+2066/U+2069 bidi isolates.
- `uppercase tracking-[…]` breaks Nastaliq. `.eyebrow` and `.field-label` are neutralised globally;
  for an inline arbitrary `tracking-*` add `${isUrdu ? '!tracking-normal' : ''}`.

### Line height

One baseline in `src/index.css` owns the Nastaliq line boxes; components do not set their own.

```css
[dir="rtl"] :is(h1, h2, h3, h4, h5, h6) { line-height: 1.8; }
[dir="rtl"] :is(p, li, dd, dt, figcaption, blockquote) { line-height: 1.95; }
```

Nastaliq needs a taller box than Latin at the same point size, and a Tailwind font-size shorthand
carries a box sized for Latin (`text-2xl` gives 32px, `text-xs` gives 16px), so without a baseline
every heading and paragraph silently collides in Urdu.

The selector form is load-bearing:

- `[dir="rtl"] :is(h1…)` is specificity (0,1,1). That is what beats the shorthands, including a
  responsive variant such as `sm:text-2xl`, which is emitted after this file.
- `[dir="rtl"] :where(h1…)` is (0,1,0) and **loses** to those responsive variants. Tested: with
  `:where`, a `sm:text-2xl` heading came back 24px/32px (ratio 1.33) instead of 1.8.
- `[dir="rtl"] .leading-4/5/6` is (0,2,0) and outranks the baseline, so a component holding one of
  those utilities needs the important form to escape it.

So to override the baseline on one element, use the important variant:

```tsx
<h1 className="text-[26px] leading-[1.12] rtl:!leading-[2] sm:text-[40px]">
```

A plain `rtl:leading-*` is outranked by the baseline and is silently ignored. Controls (buttons,
inputs, fixed-height chips) are deliberately outside the baseline: a taller line inside a fixed
height clips the glyph instead of wrapping it.

Audit command, run against the built app: walk every route in Urdu, read `getComputedStyle` for
each heading and prose element, and report any ratio under 1.7 or any `scrollWidth > clientWidth`.

## Urdu voice

Natural Pakistani Urdu, not a word-for-word rendering of the English sentence. Rewrite the clause
so an Urdu reader would say it that way. Keep the hedge strength of the English exactly:
"may", "can", "is not proof of" all carry meaning and must survive.

- Keep in Latin script: gene symbols (`blaCTX-M`, `mecA`), organism names (*E. coli*), units
  (`mg/L`, `µg/mL`), database names (CARD, NCBI), abbreviations (MIC, ESBL, AWaRe, One Health).
- On first use of an abbreviation, show the English term in parentheses where it helps.
- Explain a term in Urdu rather than inventing an awkward one-word coinage.
- Never translate a Latin organism name into a vernacular plant/animal name.

## Adding keys

Interface keys live in `en.ts` / `ur.ts`, which are **shared files**. Additions go through a
per-area module so parallel work cannot collide:

```
src/i18n/en/<area>.ts   export const <area> = { … } as const
src/i18n/ur/<area>.ts   export const <area> = { … }   // same shape, Urdu values
```

The owning file is then referenced as one section inside `en.ts` and `ur.ts`.

## Verifying

```sh
npx tsc -b --pretty false      # types, and that every key you used exists
node scripts/check-i18n.mjs    # every English leaf has Urdu, no orphans, no copy-paste leftovers
npm run check:text             # typography rules (no em dashes) across all text sources
npx vitest run
```

`check-i18n.mjs` exits non-zero on a missing key, an Urdu key with no English parent, or an Urdu
value byte-identical to its English one (unless that key is on its intentional-passlist).
