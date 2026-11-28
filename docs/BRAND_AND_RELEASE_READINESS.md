# Brand and Release Readiness

Date: 2026-11-27. Author: Aden Sarwar. Scope: the brand experience, the two characters, the welcome screen, Demo Mode, the typography safeguard, and release readiness of ResistomeView.

This report separates what was changed, what was verified by running the built application, and what is still outstanding. Nothing is listed as complete unless it was observed.

## 1. Implemented changes

| Area | Files | Change |
| --- | --- | --- |
| NOVA | `src/components/Nova.tsx` (new), `src/index.css` | Original organic microscopic explorer as inline SVG with nine reusable states: idle, greeting, looking, pointing, guiding, explaining, celebrating, resting, transitioning. Rounded translucent aqua and teal body, amber illuminated centre, restrained eyes, six drifting filaments, gentle float and glide motion. Recognisable at 18 px and at 132 px. No 3D engine, no new dependency, no external asset. |
| ROVI | `src/components/Rovi.tsx` | Unchanged. ROVI keeps its existing robot design and every contextual assistance duty. It was not redesigned, merged, replaced, or removed, and no third mascot was introduced. |
| Guidance engine | `src/lib/guidance.ts`, `src/components/RoviGuide.tsx` | Extended, not duplicated. Tours gained `character` (rovi or nova), `multiRoute`, and `demo`; steps gained an optional `route`. The provider gained pause, resume, replay, a progress bar, and a next-step preview. A multi-route tour navigates the real router to each step's route, so what gets highlighted is the genuine component on the genuine screen. `roviStateToNova` maps existing step states onto NOVA poses, so no existing step data was rewritten. `validateTours` now rejects a multi-route tour with a step that has no route. |
| Welcome screen | `src/components/WelcomeScreen.tsx` (new), `src/App.tsx` | Sequence: scientific background, NOVA emerges and greets, then "ResistomeView", "One Health AMR & Molecular Mechanism Explorer", the original statement "Curiosity connects the smallest things to the biggest questions." attributed to RESISTOMEVIEW, a progress cue, then the app. Skippable at any moment, 3.6 s designed duration, once per browser session (`resistomeview.welcome-seen.v1` in session storage), replayable from the sidebar and via `replayWelcome()`. It renders over the already mounted application, so authentication, guest access, saved sessions, and workspace restoration are never gated by it. |
| Demo Mode | `src/components/DemoMode.tsx` (new), `src/lib/guidance.ts`, `src/components/AppShell.tsx`, `src/pages/LoginPage.tsx` | "Explore Demo" entry points in the sidebar and on the login screen, with the required description. Three choices: Guided Tour (20 steps, about 2 to 3 minutes), Quick Tour (7 steps, about 45 to 60 seconds), Explore Independently (no tour). Also reachable through `?demo=1`, which is stripped from the URL once consumed. |
| Coexistence | `src/components/RoviGuide.tsx` | `GuideMeButton` returns null while a NOVA tour is active, so the two guides never open competing bubbles. Only one dialogue surface is rendered at a time. NOVA leaves when the tour ends and ROVI is immediately available again. |
| Palette | `src/index.css` and new surfaces only | Deep ocean teal `#0F766E`, soft aqua `#DDF4EF`, warm ivory `#FAF9F5`, deep ink navy `#172B3A`, muted amber `#E5A84B`, soft slate `#64748B` applied to the welcome screen, the demo chooser, and NOVA. Existing pages were not repainted, in line with the instruction that this is a refinement and not a redesign. |
| Typography safeguard | `scripts/check-typography.mjs` (new), `package.json` | `npm run check:text`, chained into `npm test`. Three stages: characters, escape sequences, built bundle. |

## 2. Runtime verification

Verified against the production build served by `npm run preview` on `http://localhost:4173`, driven in a real browser. Console was checked afterwards: no messages, no errors, no warnings.

| Check | Observed result |
| --- | --- |
| Welcome content | "RESISTOMEVIEW | One Health AMR & Molecular Mechanism Explorer | Curiosity connects the smallest things to the biggest questions. | RESISTOMEVIEW | Skip intro" |
| NOVA on the welcome screen | Present, `role="img"`, aria-label "Nova welcomes you to ResistomeView.", eight animated elements |
| Welcome progress cue | `role="progressbar"` present, labelled "Opening ResistomeView" |
| Welcome focus and skip | Focus lands on "Skip intro"; it is the only control; the overlay itself also dismisses |
| Once per session | Session flag `resistomeview.welcome-seen.v1` set to "1"; a reload in the same session does not repeat the intro |
| Replay | `replayWelcome()` (sidebar "Replay welcome intro") reopens the identical screen |
| Welcome auto-close | Closes on its own timer. Measured 5.0 s from mount to unmount while replayed over the chart-heavy dashboard, against a designed 3.9 s (3.6 s plus the 0.26 s exit). The difference is render time on that page, not an artificial delay. |
| Login demo entry | "Start the demo" signs into the guest workspace, lands on `/dashboard`, and opens the Demo Mode chooser |
| Chooser content | "EXPLORE DEMO | Take a guided tour of ResistomeView | Take a guided tour and discover how ResistomeView makes antimicrobial resistance and molecular mechanisms easier to explore." plus Guided Tour (about 2 to 3 minutes), Quick Tour (about 45 to 60 seconds), Explore Independently |
| Explore Independently | Chooser closes, no tour starts |
| Guided tour, real components | Highlight ring tracked real anchors in order: `home-question`, `home-entry-microbes`, `app-view-switch`, `case-summary` |
| Guided tour, multi-route | Step 6 navigated the real router from `/dashboard` to `/explorer/case/esbl` and highlighted `case-summary` there |
| Guided tour, presenter | NOVA, with state-specific labels such as "Nova is pointing at the highlighted area."; progress bar read 15% at step 3 of 20 |
| Tour controls | Close guide, Previous, Next, Pause tour, Skip step, Replay tour, Exit tour all present in the bubble |
| Pause and resume | Paused pill "Nova tour paused" reading "Tour paused at step 7 of 20" with Resume and Exit tour; Resume returns to the same step |
| Exit | Tour closes, no dialogue left on screen |
| Quick Tour | Opens as "Nova guide: Nova quick tour", header "STEP 1 OF 7" |
| ROVI preserved | After a NOVA tour ends, the "Guide me" control returns and starts the existing ROVI tour "Rovi guide: Work through this case" with the ROVI character |
| No competing helpers | `[data-rovi="app-guidance"]` absent during both NOVA tours, present again after exit |
| Isolation | Demo runs on the local guest workspace; the chooser states that it makes no external requests, needs no API key, cannot read another workspace, and that simulated values are labelled |
| Nested route refresh | `/` and `/explorer/case/esbl` both return HTTP 200 from the preview server |

Two defects were found by this verification and fixed:

1. `LoginPage` re-rendered with a user set immediately after `login()`, so its `<Navigate to="/dashboard">` guard replaced the intended `/dashboard?demo=1` navigation and the chooser never opened from the login card. The demo intent now travels in component state and the guard emits `/dashboard?demo=1` itself.
2. The welcome close timer restarted on every parent re-render, because `onDone` is an inline arrow and `finish` depended on it. `finish` is now referentially stable, keeps `onDone` in a ref, and is guarded against running twice.

## 3. Typography

30 em dashes were replaced across `index.html`, `README.md`, `src/data/cases.ts`, `src/data/education.ts`, `src/data/mechanisms.ts`, and the Dashboard, CaseStudy, Mechanisms, OneHealth, References, and Stewardship pages. Each was replaced according to the sense of its sentence with a comma, colon, parentheses, semicolon, or full stop. Hyphens in scientific compounds and unspaced en dashes in numeric ranges were preserved.

One instance survived the character scan and was found only by inspecting the built bundle: `src/data/glossary.ts` carried em dashes written as backslash-u escape sequences, which the bundler decoded into the shipped chunk. It now reads "Standardised phenotypic methods (broth dilution, gradient diffusion, or disc diffusion) that measure inhibition of a defined isolate under controlled conditions."

The safeguard was extended because of that finding. `npm run check:text` now runs three stages and exits non-zero on any hit:

1. Characters: em dash, horizontal bar, figure dash, and a spaced en dash used as a sentence break, across 65 UTF-8 text files.
2. Escapes: the backslash-u form of each banned code point (2014, 2015 and 2012) written literally in source text, which is how the glossary instance hid from stage one.
3. Bundle: every `.js`, `.css`, `.html`, `.json`, and `.svg` file in `dist`.

Current result: `PASS`, `escape check: no em-dash escape sequences in source text`, `bundle check: dist scanned, no banned dashes`. The check reports its own scope and states that binary assets, images, and external services were not checked. `package-lock.json` is excluded because its prose belongs to third-party packages.

## 4. Build, tests, dependencies

| Check | Command | Result |
| --- | --- | --- |
| Type check | `npx tsc -b` | Pass, no errors |
| Unit tests | `npx vitest run` | 6 files, 67 tests passed |
| i18n coverage | `npm run check:i18n` | 1021 English interface strings, 1021 with Urdu (100%) |
| Typography | `npm run check:text` | Pass, all three stages, 108 text files across 11 top-level paths |
| Production build | `npm run build` | Pass, 10.3 s. Largest chunks `index` 618.48 kB (gzip 181.74 kB) and `chartData` 399.70 kB (gzip 108.70 kB) |
| New dependencies | `package.json` | None. Runtime dependencies remain lucide-react, react, react-dom, react-router-dom, recharts |

The main chunk grew from 315.06 kB to 618.48 kB (gzip 97.90 kB to 181.74 kB). Both complete
dictionaries are statically imported, because a language switch must not need a round trip, and
`resolveTree` deep-merges the Urdu patch over the English base at render time. So every visitor
carries both languages to read one. Vite flags the chunk at its 500 kB warning limit, and it is
left flagged rather than silently raised: splitting the dictionaries per language would need a
loading state on every switch, which the offline-first posture does not want. The route components
are separate chunks and stay 8 to 55 kB.

## 5. Accessibility

Keyboard: every tour control is a real button (Previous, Next, Pause tour, Skip step, Replay tour, Exit tour, Close guide, Disable guidance); the paused pill exposes Resume and Exit tour; Escape closes an active tour; the welcome screen focuses Skip intro on open and closes on Escape; the demo chooser uses the shared `useDialogFocus` trap.

Semantics: `role="dialog"` with a descriptive `aria-label` on the welcome screen, the demo chooser, the tour bubble, and the paused pill; `role="status"` with `aria-live="polite"` on step instructions; `role="progressbar"` on the welcome cue; NOVA is `role="img"` with a state-specific label and `focusable="false"`, so a screen reader hears what NOVA is doing rather than a decorative graphic.

Motion: every NOVA and welcome animation is switched off by the in-app motion toggle through `[data-motion="off"]`, and the global `prefers-reduced-motion` block still applies. The welcome screen detects reduced motion itself, because it mounts outside the workspace context, and shortens to a static 1.2 s card with no animation classes. No animation blocks interaction and no dialogue overlaps.

Verified in the browser: the header control labelled "Turn off non-essential animation" sets `data-motion="off"` on the root element and reports `aria-pressed="false"`; with animation off a NOVA guided tour still starts, still shows its instruction, and still draws the highlight ring, so nothing about the tour depends on motion. NOVA is rendered without any `nova-*` animation classes in that state, which is a stronger guarantee than overriding them in CSS. Clicking the control again restores `data-motion="on"`.

Not verified in a browser this session: the operating-system `prefers-reduced-motion` path (it cannot be emulated through the automation surface, so it rests on the code path plus the global CSS block), the mobile viewport layout of the chooser and the tour bubble, and a visual screenshot. The in-app browser surface reported itself hidden, so `take_screenshot` could not produce an image and verification was structural (DOM level) instead. This is recorded rather than claimed as done.

## 6. Demo Mode isolation

The demo runs entirely in the browser on the existing local guest workspace. It requires no API key, issues no network request, and does not modify the bundled datasets in `src/data`. Demo activity is written to the same local workspace storage as any other session and is keyed by the local workspace identifier, so it cannot read another workspace and is not shared with authenticated private data. Simulated values shown during the tour, the MIC and breakpoint comparison and the One Health 0 to 100 index, keep their existing "simulated" labels, and references keep their verification status and provenance. No synthetic value is presented as an experimental result.

## 7. Documentation

`docs/DEPLOYMENT_READINESS.md`, `docs/DEMO_VIDEO_SCRIPT.md`, `docs/DEMO_VIDEO_STORYBOARD.md`, and `docs/README_MINIMISATION_NOTES.md` were added, and `README.md` was reduced to minimum necessary public disclosure (95 lines to 86). Internal phase reports were kept in `docs/` and none was deleted. Repository visibility was not changed, nothing was deployed or published, no demo video was generated, and no external media or AI generation service was used.

Findings worth acting on from the deployment audit: `base` is not set in `vite.config.ts`, so a sub-path host such as GitHub Pages would serve broken asset URLs without either a `base` value or a different host; the app reads no environment variables at all; there are no `fetch` or XHR calls to remote hosts in `src`; and the only addresses in the bundle are demo placeholders. Nested routes need a SPA rewrite rule on every host except one that serves `index.html` for unknown paths by default.

## 8. Outstanding and blocked

1. Visual confirmation of NOVA and the welcome screen by screenshot, blocked by the hidden in-app browser surface. Structural verification was used instead.
2. Operating-system `prefers-reduced-motion` emulation and a mobile viewport pass for the chooser and the tour bubble. The in-app motion toggle was verified in the browser; the OS preference path was not exercised.
3. The demo and deployment link in `README.md` is a placeholder until publication is approved. Publishing, deploying, and any change of repository visibility all require an explicit decision from the owner and were not performed.
4. No hackathon rulebook was found in the repository, so README minimization followed general minimum-necessary disclosure. If the competition requires public source, that conflicts with the instruction to keep the repository private and needs the owner's decision.
5. The welcome sequence measures about 5 s when replayed over the dashboard instead of the designed 3.9 s, because that page commits several chart renders while the intro is up. Shortening it would mean deferring chart work until the intro closes, which is a change to existing page behaviour and was not made without approval.

## 9. Licensing comparison

Added 2026-11-28. **No licence has been selected and none is recommended below.** The repository is private and carries no licence file. This section only records the position of each layer and the trade-offs, so that a later decision by the owner is made with the constraints visible. A licence cannot grant rights the project does not hold, so the layer table has to be settled before any option is chosen.

### 9.1 What is in the repository, and where the rights stand

| Layer | Location | Position today | Verified from |
|---|---|---|---|
| Application code | `src/`, `scripts/`, config files | Written for this project, with AI assistance during development. No licence stated, so default copyright applies | `README.md:58` AI-use note |
| Runtime dependencies | `package.json` | Five runtime packages: react, react-dom, react-router-dom, recharts (MIT), lucide-react (ISC) | Each package's own metadata, recorded in `README.md:60-68` |
| Bundled fonts | `public/fonts/` | Four `woff2` subsets, Inter and Noto Nastaliq Urdu, both SIL Open Font License 1.1, self-hosted and redistributable inside an application | `public/fonts/README.md:6-18` |
| English educational text | `src/data/`, `src/i18n/en.ts`, `src/i18n/en/` | Original short summaries and plain-language wording written for the project | Read in place |
| Urdu translations | `src/data/ur/`, `src/i18n/ur.ts`, `src/i18n/ur/` | Derivative of the English text; same rights position, plus an unmet human review need | Read in place |
| Reference records | `src/data/references.ts` (27 records) | Links plus brief factual summaries. The application asserts no licence for any third party's content, and `docs/TEST_DATA_PROVENANCE.md:16` says reuse terms must be confirmed before redistributing content | `docs/TEST_DATA_PROVENANCE.md:13-16` |
| Third-party database terms | CARD, WHO, EUCAST records referenced by gene and mechanism rows | CARD restricts commercial use without a written licence; other publishers carry their own conditions. None of this is reflected in the app | `docs/COMPETITIVE_POSITIONING.md:22`, `:157` |
| Discover & Play media | `public/videos/` (5 MP4, 55 MB), `public/posters/` (5 PNG, 4.6 MB) | **Undocumented.** No author, tool, date, or reuse condition recorded anywhere in the repository | `du` over both directories; absence confirmed in `docs/TEST_DATA_PROVENANCE.md` and `git log -- public/videos` |
| Resistome Quest code | `src/features/resistome-quest/` | Ported from a separate project directory. The port adopted none of that project's dependencies, so no `@google/genai`, `motion`, or `express` code is present. Illustrations are layered SVG written for the mission and audio is Web Audio synthesis, not an asset pack | `package.json` runtime list, `src/features/resistome-quest/characters/`, `game-engine/audio.ts` |
| Unpublished research | Not in this repository | Any thesis, dataset, method, or manuscript the owner has not published is outside this repository and is not affected by any licence chosen for it | Repository contents |

### 9.2 Options, compared without selecting one

| Option | What it would grant | Why it fits this project | What it costs |
|---|---|---|---|
| Status quo: no licence file | Nothing. Copyright stays with the author and no reuse rights are given | Matches the present state exactly: repository private, publication not approved, scientific review not done | Anyone reading the source without permission has no rights, and a hackathon or journal that expects an open licence cannot be satisfied |
| MIT for code | Broad permission to use, modify, and relicense code, with attribution | Small, familiar, and compatible with the five MIT/ISC runtime packages already in use | Says nothing about the text, translations, or media, and would let commercial reuse of teaching content the project does not fully own |
| Apache-2.0 for code | As MIT, plus an explicit patent grant and a NOTICE mechanism | Useful if any part of the work is or becomes patentable | Heavier text, and the same silence on non-code layers |
| GPL-3.0 or AGPL-3.0 for code | Permission conditional on derivatives staying free under the same terms | Keeps forks of the tool open | Copyleft can deter institutional adoption, and mixing with the non-code layers needs careful drafting |
| CC BY-NC 4.0 for content | Permission to share and adapt the educational text with attribution, non-commercially | Closest to the constraints already visible in the sources the app cites, including the CARD non-commercial position | Creative Commons discourages using its licences for code, so it can only cover part of the repository |
| Split licensing: permissive code plus non-commercial content, with a data note | Different terms per layer, stated plainly in the README | Matches the layer table above rather than pretending one licence fits code, prose, translations, and media | Three files or sections to maintain, and reviewers find it confusing unless the boundaries are spelled out |

### 9.3 What has to be resolved before any of the above

1. The Discover & Play media (checklist row K9). Until authorship and tooling are recorded, no licence can honestly cover `public/videos/` and `public/posters/`.
2. The Resistome Quest origin story. The port is dependency-free, but whether the original mission was written by the same author, and with what tools, is not recorded in this repository.
3. The reuse terms of each cited publisher, already flagged at `docs/TEST_DATA_PROVENANCE.md:16`. Linking is safe; redistribution of content is a separate question.
4. Independent scientific review (checklist sections A to L). Licensing a reviewed-but-wrong claim, or a wrong claim that later becomes cited, is a worse outcome than delaying.
5. Any institutional, thesis, or competition obligation on the owner, which may narrow or decide the options above.
