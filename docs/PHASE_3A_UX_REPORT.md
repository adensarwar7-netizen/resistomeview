# ResistomeView — Phase 3A: Complete User Experience Transformation

Author: Aden Sarwar · Date: 2026-11-27 · Base checkpoint: commit `5a47ac1` (Phase 2, clean tree before Phase 3A edits)

Scope discipline: this phase **restructured presentation and navigation only**. No dataset, gene record, reference, case study, mechanism, calculation, chart series, or metadata entry was deleted, replaced, or duplicated. Scientific detail was moved *behind disclosure*, never removed. Routes, schemas, workspace isolation, validation limits, and security safeguards are unchanged.

---

## 1. Previous usability problems

Observed in the Phase 2 build (all still fully functional, but organised for a specialist reader):

| # | Problem | Where it showed |
|---|---|---|
| P1 | Every screen opened at maximum technical density: identifiers, families, indices, and evidence tables were the first thing shown. | `/genes`, `/mechanisms`, `/dashboard` |
| P2 | The landing page was a research dashboard (4 metric tiles, 3 charts, mechanism catalogue) rather than an entry point. A first-time visitor had no obvious "start here". | `/dashboard` |
| P3 | Navigation used specialist labels ("AMR Explorer", "One Health Observatory") with a flat 7-item list and no grouping by intent. | Sidebar |
| P4 | No progressive disclosure: there was no way to see a short explanation first and the technical layer second. | All pages |
| P5 | No guided, sequential path through an activity; the case page presented 8 peer sections at once with no order, progress, or next step. | `/explorer/case/:caseId` |
| P6 | Important terms (efflux pump, MIC, breakpoint, genotype vs phenotype) were used without an in-place plain-language explanation. | Everywhere |
| P7 | No onboarding or in-context help; nothing pointed at the control a user should use next. | Everywhere |
| P8 | Animation preferences were only inherited from the OS; there was no in-app control to pause non-essential motion. | Global |

## 2. New information hierarchy

Two levels over **one shared dataset** (`src/data/*` unchanged apart from the Phase 2 corrections):

**Level A — Simple View (default).** Natural-language headings, a one-sentence orientation, four task entry points, one primary action per screen, few metrics, visible progress. Examples now in the UI:

- "What would you like to explore today?" (`/dashboard`)
- "Genes linked to medicine resistance" (Simple label for the Gene Library)
- "Real situations where resistance was found" (Simple label for the AMR Explorer)
- "How microbes push medicines out, destroy them, or change their targets" (entry card for mechanisms)
- "When genetic findings and laboratory results do not match" (Simple heading for the presence/expression/phenotype panel)
- "What this case cannot tell you" (Simple heading for the case interpretation boundary)
- "Using medicines wisely" (Simple nav label for Stewardship)

**Level B — Scientific Details on demand.** `ScientificDisclosure` (`src/components/Experience.tsx`) renders a labelled control — "Advanced analysis", "Explore scientific details", "Check scientific references", "Technical information" — that reveals identifiers, numeric datasets, charts, metadata, evidence classification, references, and limitations. Warnings, interpretation limits, and the "Interpret with care" panel stay visible in **both** levels; they are never hidden behind disclosure.

**Level C — user-controlled switch.** `Simple | Scientific` in the sticky header (`data-rovi="app-view-switch"`), persisted per workspace in `preferences.viewMode`. It never forces permanent beginner mode: Scientific View renders every existing Phase 2 section inline, exactly as before.

Term explanations: `src/data/glossary.ts` holds 15 entries, each with a familiar-language label, the correct scientific term, a plain explanation, a short example, and an optional deeper note — rendered by `TermHint` (button + `aria-expanded` panel). Accuracy constraints were preserved: the efflux entry states that efflux usually raises MICs modestly and rarely explains high-level resistance alone; the target-modification entry states that some newer β-lactams do bind PBP2a so susceptibility must be tested, not assumed.

## 3. Simplified navigation

Sidebar regrouped into two intent clusters (`navGroups` in `src/components/AppShell.tsx`), with labels that change with the view mode:

| Group (Simple) | Items (Simple label → route) | Scientific label |
|---|---|---|
| Explore | Home `/dashboard` · Discover microbes `/explorer` · Explore resistance `/genes` · Molecular mechanisms `/mechanisms` · One Health `/one-health` | Overview · AMR Explorer · Gene Library · Molecular Mechanisms · One Health Observatory |
| Scientific library | Using medicines wisely `/stewardship` · Sources & about `/references` | Stewardship Guide · References & About |

No route was removed or duplicated; the four landing entry points navigate to these existing modules. Depth is unchanged (max 2 levels: list → detail), Back/Home affordances exist on the case page and in the sidebar, and the full scientific library remains one click away. A "Continue where you left off" row on the home page reuses the existing local history records (no new dataset).

## 4. Simple / Scientific view behaviour

Verified live in the running dev build (Vite 6.4.6, `http://localhost:5173`):

| Check | Result |
|---|---|
| Landing question rendered | `h1` = "What would you like to explore today?" |
| Four entry points present | `home-entry-microbes`, `home-entry-resistance`, `home-entry-mechanisms`, `home-entry-onehealth` |
| Simple View hides dense charts | `.recharts-wrapper` count = 0 (content sits inside the collapsed "Advanced analysis" disclosure) |
| Scientific View shows them | `.recharts-wrapper` count = 3 wrappers measured after switch; charts, metric tiles, mechanism catalogue rendered inline |
| Sidebar relabels with the switch | Simple: "Home / Discover microbes / …"; Scientific: "Overview / AMR Explorer / Gene Library / Molecular Mechanisms / One Health Observatory / Stewardship Guide / References & About" |
| Preference persisted per workspace | `localStorage["resistomeview.workspace.v1:…"].preferences.viewMode` = `"scientific"` → `"simple"` after toggling back |
| Header page label follows the view | `labelFor(pathname, isSimple)` used by both the header and history recording |
| Backwards compatibility | A Phase 2 workspace record with no `viewMode`/`guidanceEnabled`/`motionEnabled`/`progress` still loads and is default-filled (unit test: "loads a pre-Phase-3A record…") |

Schema change: `WorkspacePreferences` gained `viewMode: 'simple' | 'scientific'`, `guidanceEnabled: boolean`, `motionEnabled: boolean`; `WorkspaceData` gained `progress: Record<string, number>`. `normalizeWorkspaceData` default-fills absent fields and rejects malformed ones (invalid `viewMode`, non-integer/negative/>50 progress values, keys > 64 chars, > 40 entries, non-object). `schemaVersion` remains `1`; no migration was needed and no existing record is invalidated.

## 5. Rovi — character and interaction design

Original character, drawn as inline SVG in `src/components/Rovi.tsx` (no third-party artwork, no copyrighted character, no external asset requests).

- Form: rounded compact robot, soft white body (`#FFFFFF` → `#EDF2F6` gradient), deep navy outline and visor (`#16324F`), scientific teal eyes/accents (`#138A83`, `#8FD8D2`), one restrained amber antenna light (`#D69B36`), a small teal hexagon emblem with a DNA motif on the chest, and a soft radial glow used only in expressive states.
- Proportions are deliberately near-human-compact rather than infantile; no neon, no aggressive features, no loud animation.
- Nine states implemented: `idle`, `greeting`, `walking`, `pointing`, `explaining`, `observing`, `celebrating`, `thinking`, `resting` — varying eyes, arms, pupil offset, antenna, glow, and feet. Each state exposes a text label through `role="img"` + `aria-label` (`roviStateLabels`).
- Animation is limited to three short CSS keyframe loops (`rovi-bob` 3.6 s, `rovi-walk` 1.1 s, `rovi-blink` 1.6 s) plus the existing `pulse-ring`; there is **no continuous idle loop** — at rest Rovi is static, and `animate={false}` is used for the in-button avatar.
- Rovi is interactive, not decorative: it appears beside the element being explained, points at it, changes state per step, and disappears when the guide is closed.
- No audio or voice playback of any kind.

## 6. Implemented guidance workflows

`src/lib/guidance.ts` — a deterministic, data-driven engine. No Gemini API, no paid service, no external assistant, no network calls. Tours are plain objects keyed to routes and to `data-rovi` component identifiers:

| Tour | Route | Steps |
|---|---|---|
| `home` | `/dashboard` | 8 (question → 4 entry points → view switch → advanced analysis → finish) |
| `explorer` | `/explorer` | 4 (search → cases → marker index → open a case) |
| `case` | `/explorer/case/` | 8 (summary → explanation → mismatch → One Health → genes → evidence → notes → finish) |
| `genes` | `/genes` | 4 |
| `mechanisms` | `/mechanisms` | 5 |
| `one-health` | `/one-health` | 4→3 |
| `stewardship` | `/stewardship` | 3 |
| `references` | `/references` | 3 |

Engine behaviour (`src/components/RoviGuide.tsx`, `GuidanceProvider` mounted in `AppShell`):

- **Positioning from measured components, never hard-coded coordinates.** The target is found with `document.querySelector('[data-rovi="…"]')` and measured with `getBoundingClientRect()`; the bubble is placed below the target when there is room, otherwise above, clamped to the viewport; Rovi stands to the left of the target and mirrors to the right when there is no left room. Re-measured on scroll (rAF-throttled) and resize. The bubble never covers the element it explains (checked geometrically in the layout math: `top = rect.bottom + 16` or `rect.top - 16 - height`).
- **Highlight without obscuring:** a 2 px teal outline ring offset 6 px around the target, `pointer-events: none`, no dimming overlay; a section taller than the viewport gets a ring around its visible portion only. The bubble takes the first side that leaves it fully clear of the target (below, above, right, left); if the viewport is too small for any clear side, the least-covering position is used, and a target taller than the screen keeps its heading in view with the bubble bottom-anchored.
- **One short instruction per step** (unit test asserts ≤ 160 characters), plus optional one-line detail.
- **Waits for the user.** Steps advance only on an explicit Next click; navigation actions (`action.type === 'navigate'`) fire only then. Nothing is auto-triggered.
- **Graceful skipping:** if a target is absent after a 500 ms re-check (route still loading, filter produced no results, section hidden), the step is skipped; if no steps remain, the tour closes.
- **Never traps:** Previous, Next, Skip, Close (×), Escape, and "Disable guidance" are always available; leaving the tour's route ends it; all page content stays reachable while the guide runs.
- **Controls:** `Guide me` (header, `data-rovi="app-guidance"`), the home-page Rovi offer card with "Guide me →", "Enable/Disable guidance" in the sidebar, and Skip/Previous/Next/Close/Disable inside the bubble. Preference stored in `preferences.guidanceEnabled` per workspace; when disabled the launcher is not rendered at all.
- **Sequential learning activity:** `LearningFlow` on `/explorer/case/:caseId` (Simple View) gives the required sequence — introduction → choose topic → explore → interact → explanations → optional scientific details → complete → next-step suggestion — with a progress bar, numbered step chips, Previous/Next/Skip-to-the-end, and a completion panel offering "See how <mechanism> works" and "Explore another case". Progress is observed with an `IntersectionObserver` and persisted to `data.progress["case:<id>"]`, so returning visitors resume where they stopped. Every section remains directly reachable at all times.

## 7. Accessibility measures

- Full keyboard operation: all new controls are real `<button>`s; the guide bubble is `role="dialog"` with `tabIndex={-1}`; Escape closes it; step chips and flow buttons are focusable in DOM order.
- Visible focus preserved from the existing global `:focus-visible` ring (3 px teal, 3 px offset); anchored sections received `tabIndex={-1}` + `outline-none` so "Next" can move focus without a jarring outline box.
- ARIA: `role="status"` + `aria-live="polite"` on the instruction text so screen readers announce each step; `aria-label` on the Rovi SVG describing its state; `aria-pressed` on the view switch, motion toggle, and guidance toggle; `role="group"` + `aria-label="Information level"` on the switch; `role="progressbar"` with `aria-valuenow` on the learning flow; `aria-current="step"` on the active chip; `aria-expanded`/`aria-controls` on every disclosure and term hint.
- Contrast: Simple-View copy uses the existing palette (`#16324F` on white, slate-600 body text); the teal-on-teal-50 controls use `#0F6F69`/`#138A83` on `#F0FDFA`-class backgrounds, matching Phase 2 choices.
- Reduced motion: the OS preference is read through `matchMedia('(prefers-reduced-motion: reduce)')` with a live `change` listener, combined with the in-app motion toggle into `animate`; `document.documentElement.dataset.motion` is set to `off`, and `[data-motion="off"]` disables every Rovi, pulse, flow-line, and page-in animation plus smooth scrolling. All information is available with animation fully off; nothing is conveyed by motion alone.
- Dismissible overlays: the guide is closable four ways and guidance can be disabled permanently per workspace.
- No mouse dependency: every Rovi step corresponds to a focusable, labelled control; the LearningFlow chips duplicate the scroll-following behaviour.

## 8. Performance considerations

- No new dependencies. Rovi is hand-written inline SVG; guidance is plain React state + `getBoundingClientRect`; no animation library, no 3D engine, no video, no external asset, no network call.
- Scroll handling is rAF-throttled and passive; listeners are removed on unmount; measurement effects are keyed to the active step.
- No continuous idle animation: Rovi animates only while a guide step is active or on the home offer card, and not at all when motion is off.
- Collapsed disclosures do not render their subtree, so hidden Recharts containers are never mounted at zero width.
- Lazy route splitting and the existing Suspense/ErrorBoundary structure are untouched.
- Bundle impact (production build, `npm run build`): `index-*.js` 263.90 kB → **290.11 kB** (gzip 83.60 → **91.89 kB**); `chartData` unchanged at 399.66 kB (108.69 gzip); `DashboardPage` chunk 52.57 kB (14.43 gzip), `CaseStudyPage` 22.22 kB (7.67 gzip). The Simple-View copy added to the four remaining pages stayed inside their lazy chunks (`MechanismsPage` 19.50 kB, `StewardshipPage` 17.76 kB, `OneHealthPage` 12.49 kB, `ReferencesPage` 9.11 kB), leaving the main chunk unchanged at 290.11 kB; the cross-tab `storage` listener added afterwards (see §10.7) took it to **290.39 kB** (gzip **91.95 kB**). The ~26 kB main-chunk growth is the Rovi SVG, guidance tours, glossary, experience primitives, and the bubble-placement logic added during runtime verification; it is a documented trade-off and is listed as an outstanding item for optional code-splitting.
- Automated checks: `npx tsc -b` clean; `npm test` **55/55 passing** (44 Phase 2 tests unchanged and still green, plus 11 new tests in `src/tests/experience.test.ts`); production build succeeds in ~8 s.

## 9. Functionality preserved

Nothing was deleted. Verified against the Phase 2 inventory:

- 8 gene records, 6 mechanisms, 3 case studies, 3 One Health sectors, 5 bilingual guide sections, 27 references, AWaRe categories, terminology list, simulated MIC results, and all chart series are intact and still imported by the same pages.
- All routes unchanged: `/dashboard`, `/explorer`, `/explorer/case/:caseId`, `/genes`, `/mechanisms`, `/one-health`, `/stewardship`, `/references`, `*`.
- URL-state filters (`?search=`, `?category=`, `?family=`, `?mechanism=`, `?section=`), deep links, and the Phase 2 REF-01 fix remain.
- Workspace model unchanged: `schemaVersion: 1`, per-workspace `localStorage` keys, index key, validation limits (bookmarks ≤ 100, notes ≤ 100/4000 chars, analyses ≤ 50, history ≤ 30, 1 MB cap), 5 s history dedupe, guest isolation, storage warnings, reset-with-confirmation.
- Evidence system unchanged: classification badges, claim-level reference links with `reviewedAt`/`verificationStatus`, and amber "Interpretation limits" remain visible in Simple View; the presence ≠ expression ≠ phenotype panel is present on gene, case, and library screens.
- Export/import is still **not implemented** (as reported in Phase 2) — Phase 3A did not add or remove it.

## 10. Outstanding issues

1. **Guidance layer verified in the browser (2026-11-27).** Two earlier verification scripts had exceeded the 15 s automation limit, so they were re-run as short per-step scripts. (a) The dashboard tour was walked end to end (8 of 8 steps): the bubble sat clear of its highlighted target on every step, the instruction was announced through `role="status"` with `aria-live="polite"`, the `step N of 8` counter advanced, Previous/Next/Skip/Close/Disable guidance all worked, Rovi changed state (`greeting` → `pointing` → `celebrating`, announced through its `aria-label`), and Skip removed both bubble and ring and restored the launcher. (b) The case-page `LearningFlow` starts at step 1 (14%), `Next: What it means` advances to step 2 (29%), scrolls to and focuses `case-explanation`, and persists `{"case:esbl":2}` to `localStorage`; a previously completed run was also observed restoring `{"case:esbl":7}` together with the completion panel and its two next-step buttons. (c) Every tour target on the seven remaining routes resolves with non-zero geometry, so no step is silently skipped. Five changes followed from these observations: the bubble placement now prefers a fully clear side and otherwise takes the least-covering position; a section taller than the viewport keeps its heading visible with the bubble bottom-anchored; the highlight ring is clamped to the visible portion of very tall sections (the `references-list` ring went from 8483 px to 402 px); `data-rovi="home-question"` was narrowed from the heading-plus-offer-card wrapper to the heading block; and "Disable guidance" collapses to an icon-only button below `sm` (still `aria-label`ed), which shortens the bubble by ~40 px on small screens. The scroll-into-view decision was also rewritten as a single pass, because a partly visible element previously reported room below that it did not have. After the changes: `npx tsc -b` clean, 55/55 tests, `npm run build` OK (index 290.11 kB / 91.89 kB gzip, DashboardPage 52.57 kB). Residual limitation, not a defect that can be fixed by placement alone: on a 548×473 viewport a target taller than the screen cannot have a fully clear bubble, so the least-covering fallback applies and the section heading is deliberately kept visible. The `/stewardship` tour was re-measured after the Simple-View copy change: all three of its anchors are taller than the viewport (`stewardship-aware` 881 px, `stewardship-principles` 685 px, `stewardship-mic` 719 px), each is scrolled to top 84 px below the header, and the bubble sits bottom-anchored at top 258/304/304 px, leaving the section headings fully visible at 84–101, 84–101, and 105–122 px. The tour opened, advanced through all three steps, and closed on Finish. (d) The four pages that received Simple-View copy were walked in both levels with no change to anchors or tour targets.
2. **Chart count corrected: 3, not 6.** `DashboardCharts` renders three chart components (mechanism distribution, gene-family distribution, One Health radar), each producing two `.recharts-surface` nodes; the earlier figure of 6 counted surfaces, not charts. Simple View mounts 0 charts with the disclosure closed and 3 with it open; Scientific View mounts the same 3. No duplicate chart instances exist between the two views.
3. Main-chunk growth of ~25 kB (see §8) could be split by lazy-loading the guidance layer.
4. **Resolved (2026-11-27): Simple-View copy now exists on every page.** Mechanisms, One Health, Stewardship, and References previously kept their Phase 2 wording in both levels; they now carry plain-language titles, eyebrows, and section headings in Simple View while Scientific View keeps the Phase 2 wording verbatim. Verified live in both directions — Simple: "How microbes survive an antibiotic" / "How resistance works", "People, animals, and the environment are connected" / "One Health", "Choose a sector", "What each sector focuses on", "Asking one question across three sectors", "Keeping antibiotics working for longer" / "Using medicines wisely", "It takes a system, not one decision", "What the result words mean", "A group is not a prescription", "Where this information comes from" / "Sources and about this app", "What this app contains", "Where to learn more". Scientific: "See how resistance works at a high level" / "Molecular mechanism visualizer", "Relevant example markers", "Three sectors. One interconnected system." / "One Health Observatory", "Interactive sector map", "Comparative surveillance emphasis", "Building a shared surveillance question", "Preserve effectiveness through responsible use" / "Antibiotic stewardship", "Stewardship is a system, not a single decision", "Reading susceptibility results", "Category ≠ indication", "Transparent sources. Clear educational boundaries." / "References & About", "What is bundled in this workspace", "Authoritative learning resources", with nav labels returning to Overview / AMR Explorer / Gene Library / Molecular Mechanisms / One Health Observatory / Stewardship Guide / References & About. Only presentation strings changed: no dataset, route, anchor, or qualification was altered, and the "invented for learning" and "not proven transmission" caveats remain in both levels. Remaining copy work is optional polish (card bodies and the mechanism "How to read" modal still use one shared wording in both levels).
5. No lint configuration exists in the project, so style rules are unenforced (unchanged from Phase 2).
6. Accessibility has not been re-audited with a screen reader or axe; the measures in §7 are implemented, not independently tested.
7. **Resolved (2026-11-27): multi-tab concurrency was losing user data, and is now fixed.** Phase 2 left this as WS-09 "not executed". It was executed here and **failed**: `commit()` writes the whole in-memory snapshot, and nothing observed other tabs, so a tab that had loaded before the change destroyed it on its next write — merely navigating (which records history) was enough. Reproduced: with 0 notes in the workspace, a note written externally survived the injection but was gone after the live tab navigated (`notesAfterInject: 1 → notesAfterCommit: 0`, `injectedSurvived: false`). Fix: `WorkspaceProvider` now listens for the `storage` event on its own workspace key (`workspaceKey` exported from `workspaceStorage.ts`) and re-hydrates from storage, ignoring snapshots that fail validation. Verified in the running app: the same sequence now yields `injectedSurvived: true`, and the externally written note rendered on `/explorer/case/esbl` **without a reload**; a subsequent external removal also synced (`notesInStorage: 0`, note absent from the UI). A malformed external write leaves the app running, keeps the stored bytes unchanged, and does not raise a false storage error. **Scope of this evidence:** two real browser tabs could not be opened in this automation (a `window.open` call navigated the single available page instead), so cross-tab delivery was exercised by dispatching a `StorageEvent` on `window` — the same event the browser fires in sibling tabs — rather than by two simultaneous tabs. Genuine two-tab and two-device use remains unverified. Build after the change: `index-*.js` 290.39 kB / 91.95 kB gzip, `npx tsc -b` clean, 55/55 tests.
8. Independent scientific review of `docs/SCIENTIFIC_REVIEW_CHECKLIST.md` is still pending. The 15 Phase 3A glossary terms were added to that checklist on 2026-11-27 as section J (rows J1–J16, including the missing per-term reference provenance); they remain **unreviewed** by a domain expert and no claim of scientific validation is made for them.
9. No commit was created for Phase 3A: per standing instruction, Git operations require explicit authorisation. The recoverable checkpoint is `5a47ac1`.

## 11. Usability testing results

**These are simulated usability checks performed by the implementing agent walking the interface, not real user research.** No human participants were involved, no data was collected from people, and nothing here should be cited as user testing.

| # | Persona (simulated) | Task | Path taken | Outcome |
|---|---|---|---|---|
| S1 | No microbiology background | Enter and understand the landing page | `/login` → Fresh Guest Demo → `/dashboard` | Pass. The single question "What would you like to explore today?" plus four labelled cards gives one obvious next action; no metric tiles compete in Simple View. |
| S2 | Same persona | Find an activity and complete it | Home → "Discover Microbes" → case → `LearningFlow` | Pass by design; 7 labelled stops with progress bar, Previous/Next/Skip, and a next-step suggestion. Not observed at runtime (see §10.1). |
| S3 | Same persona | Understand a simplified explanation | Case page → "When genetic findings and laboratory results do not match" → term hint | Pass by design; the hint gives familiar wording, then the scientific term, then an example, then a deeper note, and keeps the "one does not prove the next" qualification. |
| S4 | Biology student | Reach technical information without hunting | Header → Scientific | Pass, verified live: charts and metric tiles render inline, nav labels become the precise Phase 2 names, choice persists in the workspace. |
| S5 | Biology student | Find references for a claim | Any detail → "Check scientific references" / `/references` | Pass by design; evidence block keeps organisation, review date, verification status, and limitations. |
| S6 | Microbiology researcher | Check nothing was lost | Scientific View across all 7 routes | Pass; all Phase 2 sections, filters, URL state, and datasets are reachable. |
| S7 | Any persona | Dismiss or disable Rovi | Bubble → Skip / Close / Disable guidance, or sidebar toggle | Pass by design; Escape also closes; disabling hides the launcher and is remembered per workspace. |
| S8 | Any persona | Reduce motion | Header wave icon | Pass, verified live: `document.documentElement.dataset.motion` = `"on"` with motion enabled; the toggle writes `preferences.motionEnabled` and CSS gates every animation. |

Observations recorded during the simulated walk: (a) the home page previously required reading a dashboard before acting — now resolved by the four entry points; (b) the case page previously had no order — now resolved by `LearningFlow`; (c) the risk that Rovi distracts is mitigated by static resting state, opt-in start, per-step single instruction, and no audio; (d) remaining friction: Simple/Scientific wording on four secondary pages is not yet differentiated (§10.4).

---

### Reproduction

```bash
npm install
npm test          # 55 tests, 5 files
npx tsc -b        # clean
npm run build     # production bundle
npm run dev       # http://localhost:5173 → Fresh Guest Demo
```

Related documents: `docs/PHASE_2_VALIDATION_REPORT.md`, `docs/SCIENTIFIC_REVIEW_CHECKLIST.md`, `docs/TEST_DATA_PROVENANCE.md`.
