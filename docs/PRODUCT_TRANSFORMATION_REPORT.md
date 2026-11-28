# Product transformation report

Record of the bilingual experience, investigation workspace, and visual redesign stages. Each claim
names the command or measurement that produced it. Anything not verified in the running application
is labelled as such.

Baseline for every count below is commit `73dc2f5` (application baseline). The work landed as five
stage commits: `0901eaa`, `0b93464`, `2b280bf`, `9cb45f7`, `69bb8eb`, plus `8f64af5`.

## 1. What was inspected

Before any edit: every route in `src/App.tsx`, every page under `src/pages`, the shared components,
`src/data/*`, `src/context/*`, `src/lib/*`, the i18n core, `index.html`, `tailwind.config.js`,
`package.json`, the existing `docs/` set, and the git history. Cascade questions were settled by
reading the built stylesheet rather than by reasoning about Tailwind's intent, and typography claims
were settled by reading `getComputedStyle` in a browser rather than by reading source.

## 2. What was changed

`git diff --stat 73dc2f5..HEAD` reports 110 files changed, 16,100 insertions, 845 deletions, with 74
added files and **zero deleted files**. In outline:

| Area | Change |
| --- | --- |
| Localization | Two-layer English/Urdu dictionary (`src/i18n/`), `resolveTree` merge, `useLanguage()`, language picker, `dir` and `lang` on `<html>`, `npm run check:i18n` gate |
| Content overlay | `src/data/ur/*.ts` (9 files) and the `localized*` accessors in `src/data/localized.ts` |
| Investigation | `/investigation` workspace: topics, evidence map, drafts, report export |
| Experience | Simple and Scientific views, per-workspace guidance and motion, `src/lib/navigation.ts` |
| Introduction | Welcome screen with four entry points, NOVA states, login hand-off |
| Education | `/develop` five-step resistance model, `/glossary` (15 terms) |
| Typography | Nastaliq line-box baseline in `src/index.css`, logical properties across pages |
| Cleanup | Dead imports and duplicate navigation tables removed after the nav data moved to `src/lib/navigation.ts` |

## 3. What was preserved

No dataset, module, screen, calculation, or reference was removed. The bundled record counts are
unchanged from the baseline stage and were re-measured for this report: 8 resistance determinants,
6 mechanisms, 3 case studies, 3 One Health sectors, 27 references, 4 investigation topics with 22
evidence nodes, 15 glossary terms, 5 guide sections, 2 simulated MIC results, 3 AWaRe category notes.
Authentication, the four demo roles, guest workspace isolation, and every chart and derivation still
work as before. `git diff --name-status 73dc2f5..HEAD` lists no deletions.

## 4. Investigation features

`/investigation` holds four curated topics. Within a topic the visitor places evidence nodes on a
map, records reasoning as a draft, and exports a report from `src/lib/investigationReport.ts`. Drafts
and reports persist in the visitor's own workspace under `resistomeview.workspace.v1:<id>`, are
validated on load, and are available in both languages. Nothing is sent anywhere: the export is a
local file.

## 5. External data dependencies

None at runtime. `src/` contains no `fetch`, `XMLHttpRequest`, or WebSocket call, and there are no
environment variables, no backend, and no API key. The application is offline-first: fonts are
self-hosted from `public/fonts/` as subset variable files. The 27 reference records link outward only
when the visitor clicks, with `target="_blank"` and `rel="noreferrer noopener"` (4 such links, all 4
carrying the `rel`), and the application never reads those pages back.

## 6. How bilingual works

Two layers. The interface dictionary is an English base tree (`src/i18n/en.ts` plus `src/i18n/en/*`)
and an Urdu patch tree (`src/i18n/ur.ts` plus `src/i18n/ur/*`); `resolveTree(base, patch, language)`
deep-merges them, so a missing Urdu leaf is a build-time type error rather than a silent English
fallback. Curated records stay English at rest, and only prose fields are overlaid per record id in
`src/data/ur/*.ts`, merged at read time by the `localized*` accessors. Array overlays merge position
by position, so a translated list cannot add, drop, or reorder an entry. Gene symbols, Latin organism
names, MIC notation and units are never re-typed into Urdu, which is why they cannot drift. Both
dictionaries are statically imported so a language switch needs no round trip; the cost is a 618 kB
main chunk (181.74 kB gzip), recorded in `docs/BRAND_AND_RELEASE_READINESS.md`.

## 7. How Urdu RTL was validated

Static: `npm run check:i18n` reports 1021 English interface strings, 1021 with Urdu (100%), and exits
non-zero on a missing key, an orphan Urdu key, or an Urdu value byte-identical to its English one.
`npm run check:text` passes all three stages (108 text files, source escapes, built bundle).

Runtime, in a headless browser against the production preview build, for all ten content routes in
both languages:

- Every heading and prose element was measured through `getComputedStyle`. Result: 0 headings and 0
  prose elements with a line-height ratio under 1.7 in Urdu. The 3 elements still reported as clipped
  are the intentional `line-clamp-3` case-summary cards.
- 0 elements with `scrollWidth > clientWidth`, so no horizontal overflow in either direction.
- The sidebar renders 10 links and 10 icons per language; `<html dir>` is `ltr` in English and `rtl`
  in Urdu.
- Screenshots were reviewed at 360x740, 390x844, 768x1024 and 1440x900 in both languages.

The cascade behaviour that this depends on is documented in `docs/I18N_CONVENTIONS.md`: the baseline
uses `[dir="rtl"] :is(h1, h2, h3, h4, h5, h6)` (specificity 0,1,1) because a `:where()` version
measured 0,1,0 and lost to responsive font-size shorthands. A `:where` variant was tried, measured
regressing a `sm:text-2xl` Urdu heading to 24px/32px, and reverted.

Not validated: Urdu rendering on real devices, and Nastaliq shaping in browsers other than the one
used here.

## 8. How NOVA and ROVI were preserved

Both characters kept their existing roles. NOVA gained the welcome-screen states (`greeting`,
`explaining`, `looking`, `guiding`, `pointing`) and remains `role="img"` with a state-specific label.
ROVI's per-page tours, the paused pill, and the per-workspace "Disable guidance" control are intact,
and every string in both guides now resolves through the dictionary, so the tours speak Urdu. Motion
is still switched off through `[data-motion="off"]` and the global `prefers-reduced-motion` block, and
the RTL animations mirror their direction (`drawer-in-rtl`). No tour target was removed; the routes,
steps, and actions are the ones that existed before.

## 9. How the welcome-to-login transition works

`WelcomeScreen` is a portal overlay on `document.body`, mounted over the already-rendered application,
so it never gates authentication or session restoration. It appears once per browser session, keyed by
`resistomeview.welcome-seen.v1` in `sessionStorage`, and is replayable at any time through
`replayWelcome()`; a blocked storage layer counts as "seen" rather than trapping the visitor. The
screen offers four entry points that map to existing routes (`/mechanisms`, `/explorer`, `/one-health`,
`/investigation`). Hovering or focusing a door previews it, and choosing one carries that path into
sign-in as the post-login destination. Nothing advances on a timer. Escape and the skip control close
it; focus stays inside the overlay while it is open. A visitor who is already authenticated does not
see the sign-in shortcut.

Closed 2026-11-28: the staggered first load was written but did not run. `WelcomeScreen` spread the
`rise` helper and then wrote its own `className` on the same element, and a JSX attribute written
after a spread wins outright, so `welcome-rise` never reached the DOM. Measured in the preview build:
`document.querySelectorAll('.welcome-rise').length` was 0 with full motion. Each element now carries
the class in its own className template and the spread carries only the delay, so the ordering cannot
silently drop it again, and `src/tests/welcomeMotion.test.ts` fails if that structure regresses.
Re-measured on the same build: 7 elements with computed `animation-name: welcome-rise` at delays of
0.06s, 0.13s, 0.20s, 0.27s, 0.34s, 0.41s and 0.48s, `welcome-eyebrow` still present next to the
animation class, and 0 rise elements with `prefers-reduced-motion: reduce`.

Observed, not changed: when the overlay unmounts, `document.activeElement` becomes `<body>`, so the
first Tab after the intro lands on the sign-in header rather than the card. Nothing is trapped or
lost, and no requirement asks for focus to be moved into the card, so this is left as a polish item
instead of a fix folded into an animation commit.

## 10. How Demo Mode was tested

Verified in the running app, not by reading code. From a cleared `localStorage`, the guest demo entry
was clicked in each language and the resulting workspace was followed across the ten content routes.
The three demo options (Guided Tour, Quick Tour, Explore Independently) run against the local demo
workspace and issue no external request. Workspace data lives under `resistomeview.workspace.v1:<id>`
with an index key, and the panel restores a workspace by identifier or clears one without touching
others. Storage was exercised with a corrupt external snapshot: the app keeps running, the stored bytes
are unchanged, and no false storage error is raised.

Limitation, carried forward from `docs/PHASE_3A_UX_REPORT.md`: genuine simultaneous two-tab and
two-device concurrency was never exercised. The cross-tab fix was verified by dispatching a
`StorageEvent`, which is the same event a sibling tab fires but is not the same test.

## 11. Security and performance checks

- No `dangerouslySetInnerHTML`, `innerHTML`, or `eval` anywhere in `src/`.
- Every `target="_blank"` link sets `rel="noreferrer noopener"`.
- Workspace storage is validated on load (`isWorkspaceId`, typed guards on every field, 5,000-character
  string ceilings, a 1 MB per-record cap) and an oversized or malformed snapshot is rejected rather
  than trusted.
- `npx tsc --noEmit`: clean. `npx vitest run`: 6 files, 67 tests passed. `npm run check:i18n`: 1021 of
  1021. `npm run check:text`: PASS. `npm run build`: succeeds in 10.3 s.
- Performance posture: route components are separate chunks (8.59 kB to 54.38 kB); the known cost is
  the main chunk carrying both dictionaries, and the build flags it at Vite's 500 kB warning limit. It
  is left flagged rather than the limit being raised.

### Re-measured on the merged tree (2026-11-28)

The numbers above were taken before the Discover & Play and Resistome Quest work merged. Re-run against
the merged `main`, with the historical figures kept where they were written:

| Check | Then | Now |
| --- | --- | --- |
| `npm run check:i18n` | 1021 of 1021 | 1056 of 1056, 100% |
| `npx vitest run` | 6 files, 67 tests | 12 files, 94 tests |
| `npx tsc --noEmit` | clean | clean |
| `npm run build` | succeeds in 10.3 s | succeeds in 17.7 s |
| main chunk | 618 kB (181.74 kB gzip) | 629.76 kB (185.79 kB gzip) |
| route chunks | 8.59 kB to 54.38 kB | 0.30 kB to 54.41 kB |
| Resistome Quest chunk | not present | 173.27 kB (41.61 kB gzip), lazy |
| Discover & Play CSS | not present | 6.59 kB (2.10 kB gzip) |

The main chunk still trips Vite's 500 kB warning and is still left flagged. The route-chunk range widened
because icon-only shared chunks are now emitted separately, which is why the low end moved from 8.59 kB
to 0.30 kB; the largest page chunk is `DashboardPage` at 54.41 kB.

Later the same day, after the welcome stagger fix described in section 9, the checks were run again on
the merged tree: `npx tsc --noEmit` clean, `npx vitest run` 13 files and 99 tests, `npm run check:i18n`
1056 of 1056, `npm run check:text` PASS, `npm run build` exit 0 in 13.72 s with the main chunk at
629.81 kB (185.82 kB gzip). `npm audit` reports 0 vulnerabilities.

## 12. What remains incomplete or needs approval

Incomplete:

1. **Residual hardcoded English.** Stage B's sweep did not finish every component. Known remaining
   strings and physical offsets live in `GeneLibraryPage` (search placeholder, aria labels, and
   physical `pl-10 pr-10` / `right-2.5` / `pl-9 pr-8`), `GeneDetail`, `MechanismDiagram`, `MicExplorer`,
   `MolecularNetwork`, `OneHealthDiagram`, and `ScientificEvidence`. `check:i18n` measures dictionary
   coverage, not the absence of literals, so a 1021/1021 result does not mean these are done. Closed
   2026-11-28: `GeneLibraryPage.tsx:87` now uses `gl.searchPlaceholder`, `gl.searchAria` and
   `ps-10 pe-10`, and `:92` uses `ps-9 pe-8`. A repository-wide grep of `src/components`, `src/pages`
   and `src/context` finds no `title="`, `aria-label="`, `placeholder="` or `alt="` written as an
   English literal, and the only physical offsets that remain are the log₂ tick positions in
   `MicExplorer.tsx:48-52`, which carry a comment saying the scientific axis stays LTR on purpose.
2. **Urdu SVG label collisions.** The mechanism diagrams place labels at fixed `x`/`y`
   (`label.envelope` at y=171 against `label.envelopeTarget` at y=193). Urdu strings are longer than
   English at those positions and can overlap. Not fixed: it needs per-label metrics or a layout pass,
   not a CSS rule. Addressed 2026-11-28: `DiagramText` takes per-label `urduX`/`urduY` offsets and
   `maxWidth`/`maxHeight` and scales through `fitSvgText` (`src/lib/svgText.ts`, tested in
   `src/tests/svgText.test.ts`), so the Urdu pair sits at y=165 and y=201 instead of 171 and 193
   (`src/components/MechanismDiagram.tsx:113-114`). A human still needs to look at the Nastaliq
   rendering; automated fitting is not the same as typographic approval.
3. **`/favicon.ico` returns 404.** `index.html` declares no icon and `public/` holds only fonts. This
   is the only console error in the application and is pre-existing. Reported rather than folded into
   an unrelated commit. Closed 2026-11-28: `index.html:7` declares `/favicon.svg` and
   `src/tests/favicon.test.ts` fails if the declaration or the file moves.
4. **`noteSavedOn` renders with the browser locale** rather than the selected language. Closed
   2026-11-28: `src/pages/CaseStudyPage.tsx:114` formats through `formatSavedDate(note.createdAt,
   language)`, so the date follows the chosen language rather than the browser.
5. **Tour copy promises more than it binds.** `tour.keyboardHint` names keys the tour does not listen
   for, and `RoviGuide` auto-advance can step over an `action` step. Closed 2026-11-28, and the report
   had the first half backwards: `src/lib/guidance.ts` already handled Escape, Enter, and both arrows
   with RTL mirroring, and `canAutoAdvanceGuidanceStep` already refused to advance past a step with an
   `action` (`src/tests/guidanceControls.test.ts` asserts both). What was missing was that the bubble
   never showed the hint, so the keys worked and nothing told anyone. `src/components/RoviGuide.tsx:358`
   now renders `s.tour.keyboardHint` under a step's next preview, and the hint was then driven in the
   running app on `/mechanisms`: ArrowRight advanced a real tour from step 1 of 8 to step 2 of 8 while
   the bubble was open. Enter, ArrowLeft and Escape were read in `src/lib/guidance.ts` and asserted in
   `src/tests/guidanceControls.test.ts`; they were not each driven by hand, and that asymmetry is
   stated rather than smoothed over. `check:i18n` is what prevents a hint like this from drifting away
   from the handler again: it blocks a key present in one language and absent in the other, and a
   string that becomes unused is now visible to the same key-parity review rather than silently
   stranded.
7. **No independent scientific review.** AI-assisted metadata checking is not validation; the
   checklist in `docs/SCIENTIFIC_REVIEW_CHECKLIST.md` is prepared for a reviewer and is not evidence
   that one has read anything. Still open. The checklist was extended on 2026-11-28 with per-section
   evidence locations and two new sections, K for the Discover & Play animations and L for Resistome
   Quest, neither of which carries any citation today. A reviewer has still not read anything.
8. **No licence selected** and no licence file in the repository. Still open, deliberately. A
   layer-by-layer comparison of the options, with the rights questions that have to be settled first,
   was added on 2026-11-28 at `docs/BRAND_AND_RELEASE_READINESS.md` section 9. It selects nothing.

### Closed since this report was written (2026-11-28)

Item 6 above was the last of the six to close. The order they actually closed in was 3 and 4, then 2,
then 1, then 5, then 6, each as its own commit, and the annotations above record the evidence rather
than moving the items out of the list. Items 7 and 8 are not closed and are not scheduled by this
document: one needs a human expert, the other needs the owner's decision.

Needs approval before happening:

- Deployment, publication, or any change to repository visibility. Nothing was published; the Demo
  link section of the README still says so.
- Removing or replacing any existing dataset, screen, or workspace feature.
- Splitting the dictionaries into per-language chunks, which would change the offline language-switch
  behaviour.
