# ResistomeView: One Health AMR & Molecular Mechanism Explorer

ResistomeView is an offline educational explorer for antimicrobial resistance (AMR), molecular mechanisms, and One Health context, in English and Urdu. It is a teaching environment, not a clinical database, a diagnostic tool, or a prescribing aid.

## Competition entry

Submitted to the Capital Youth Expo Hackathon, Track 1 (Education / EdTech).

AMR is hard for students because the reasoning spans three levels at once: a gene, the molecular mechanism it encodes, and what that means for a population. For a student meeting the science in a second language the barrier is higher, because the vocabulary arrives twice, once as biology and once as English. ResistomeView is aimed at secondary and early undergraduate learners, with Urdu-speaking classrooms in mind, and answers with four design choices: plain language first with the full scientific view one click away, complete English and Urdu bilingual support with right-to-left Nastaliq throughout, offline-first delivery so a school network is never a requirement, and a story-driven game in which the reasoning is practised rather than memorised.

## Problem and educational purpose

Understanding antimicrobial resistance means connecting a resistance finding to its genes, its molecular mechanisms, and its context across human, animal, and environmental health. ResistomeView brings those layers together in one offline application, written in plain language first, with the full scientific view one click away. Its purpose is education and scientific literacy for students and curious readers.

## What a visitor can do

- Sign in to a demo session with one of four roles: Microbiology Student, Researcher, One Health Analyst, or Guest / Evaluator. Email is demo-only and stays in the browser tab.
- Start on a redesigned welcome and sign-in pair: one shared animated backdrop drawn in code, a centred sign-in card, and a short Nova introduction shown once per browser session. It can be skipped, and replayed at any time from the "Replay welcome intro" button in the sidebar.
- Open Demo Mode from the "Explore Demo" button in the sidebar and choose one of four options:
  - Guided Tour: Nova walks through the real application screens, 32 steps, labelled "About 5 to 7 minutes".
  - Quick Tour: the shortest useful path through the main capabilities, 18 steps, about 2 minutes.
  - Showcase: the same 32 screens in order, advancing on their own. The label says "About 1 minute 40 seconds"; the run measured 96.8 seconds. Pause or skip at any step.
  - Explore Independently: open the prepared demo environment without starting a tour.
  Demo Mode runs entirely in the browser on the local demo workspace and makes no external requests.
- Switch between Simple View (plain language, default) and Scientific View (identifiers, datasets, charts, metadata, and references inline) with the Simple | Scientific control in the header. The choice is remembered per workspace.
- Use the ROVI in-app guide: a robot helper that leads short tours of each page from the "Guide me" button in the header. Eight page tours, 35 steps in total. Tours act only when the visitor clicks, and guidance can be disabled per workspace.
- Explore a dashboard with summary metrics and charts, three case studies (ESBL resistance, environmental AMR surveillance, efflux pumps), a gene library of eight resistance determinants (blaCTX-M, blaTEM, blaSHV, mecA, vanA, tetA, sul1, acrB) with search, filters, and evidence panels, and six molecular mechanisms as step-through diagrams of three steps each.
- Watch five short Discover & Play animations on the learning screens: local MP4 files, about 54 seconds in total, each with a matching poster, introduced by Nova and followed by a ROVI note. The player is written for this project, with keyboard controls, replay, mute, and a retry state, and the video is served from the application's own origin.
- Play Resistome Quest, the built-in detective game (described in the next section).
- Follow how resistance develops on a five-part introductory model ("How resistance develops"), and look up terms as you go in the glossary of 15 definitions.
- Work in the Investigation workspace: choose one of four investigation topics, build an evidence map of 22 nodes, and keep the analysis in the browser.
- Compare human, animal, and environmental sectors in the One Health observatory, and read the stewardship section (WHO AWaRe concepts) with a clearly labelled simulated MIC and breakpoint comparison over an eight-point MIC scale.
- Read the whole application in English or Urdu. Every interface string has an Urdu counterpart (1060 of 1060, measured by `npm run check:i18n`), and Urdu renders right-to-left in Nastaliq throughout, including the charts' labels, tooltips, and video captions. Gene symbols, Latin organism names, and MIC notation stay in Latin script inside Urdu sentences, as scientific convention requires.
- Check 27 reference records, each with a verification status, review date, and limitations. 21 are recorded as metadata-reviewed and 6 as source-excerpt-reviewed, which means the source text behind those 6 was read, not that the claim was independently validated.
- Save work to local guest workspaces: bookmarks, notes, analyses, history, and preferences stay in the browser under an rvw- identifier. The workspace panel can restore a workspace by its identifier or clear one workspace without touching the others.
- Turn non-essential animation on or off in the header; the application also respects the operating system reduced-motion preference.

All content is bundled with the application: no account server, API key, or dataset download is involved. External reference links open only when the visitor clicks them.

## Resistome Quest

A cozy lab mystery, reachable from the mission card on the "How resistance develops" screen at `/resistome-quest`. It is lazy-loaded as its own chunk, so the rest of the application does not carry it.

- Mission: *The Unusual Isolate*. A lab receives isolate K-7 with a smudged paperwork trail and an unusual susceptibility pattern, and the player works out which resistance mechanism explains it.
- Flow: title, arrival, briefing, laboratory, microscope, verdict, with a notebook and an evidence board open along the way. A pause menu, a how-to-play panel, and a mute control are available at any point.
- What the player does: reads 10 simulated disk-diffusion results, collects 10 clues, weighs 5 competing mechanism explanations (ESBL, efflux, target modification, carbapenemase, AmpC), and stamps a verdict. The verdict is scored against the evidence the player actually cited, so an unsupported answer and a well-cited uncertain answer are treated differently. Six sticker badges reward the working itself: examining samples closely, running the synergy test, returning to the bench before committing, and building the evidence board.
- Two guides, two jobs: NOVA guides, keeping the player oriented in the story and the interface, and ROVI explains the science behind what is on screen. They stay separate characters with separate voices in both languages.
- The case data is a fictional educational simulation. Isolate K-7, its zone diameters, and the surrounding story are invented for teaching. The game states this on screen, in a banner reading "FICTIONAL EDUCATIONAL SIMULATION - NOT CLINICAL GUIDANCE", and nothing in it should be read as a clinical result or a prescribing input. The science it exercises (β-lactamase hydrolysis, clavulanate synergy, plasmid-borne spread, efflux as a contributing rather than decisive mechanism) is the same science the reference library documents.
- Art and sound are code, not files: scenes are drawn as inline SVG, characters as SVG components, and the few chimes are generated procedurally through the Web Audio API with no audio assets and no autoplay. Progress is saved in the browser on the device. The mission is available in English and Urdu, including right-to-left dialogue.

## Demo link
https://resistomeview.adensarwar7.workers.dev/
https://drive.google.com/file/d/1OepKuMYLunEZAdedkmEYvifve5FCyHIv/view?usp=drive_link

## Technology

React 18.3.1 with TypeScript 5.7.3 (strict), built with Vite 6.4.6. Tailwind CSS 3.4.19 for styling, React Router 7.18.7 for navigation and the lazy-loaded quest route, Recharts 2.15.4 for charts, lucide-react 0.468.0 for icons, Vitest 5.1.2 for tests. OBS Studio for demo video recording is used and Google slides and video for ppt pitch. Licences for every package are listed with their sources in "Third-party libraries, assets and attribution" below.

No AI service, analytics, or content delivery network is called at runtime. The application makes no fetch, XMLHttpRequest, or WebSocket call; `index.html` loads no external stylesheet or script.

## Run locally

```bash
npm install
npm run dev         # development server at http://localhost:5173
npm run build       # TypeScript build check, then production build
npm run preview     # serve the production build locally
npm test            # text check and i18n coverage check, then the Vitest suite
npm run check:text  # text safeguard: fails on banned dash characters
npm run check:i18n  # fails if any English interface string has no Urdu counterpart
```

These are the only scripts defined in `package.json`; there is no lint script. `npm test` runs the two checks above and then Vitest. Measured on the current tree: the typography check scans 156 text files and passes, `npm run check:i18n` reports 1060 of 1060 strings covered, and Vitest reports 99 passing tests in 13 files. No environment variables, backend, or database are required.

## Originality and build window

The repository's git history begins on 27 November 2026 with `73dc2f5`, "chore: establish ResistomeView application baseline": 40 files, 6,071 lines, ten pages, six datasets, the core component library. There is no commit before that date, so the platform foundation arrived as one baseline import and any work that predates it is not visible in git. Everything after the baseline is recorded commit by commit, and all of it falls inside the competition build window: 34 commits on `main`, 5 on 27 November and 29 on 28 November.

What the commits show being built or reworked after the baseline:

- 27 November: evidence-linked datasets, isolated guest workspaces, the test suite, the Phase 2 validation record, the Phase 3A experience layer, then Nova, the welcome screen, and the Demo Mode tours.
- 28 November: the bilingual Urdu layer and the Investigation Studio, the resistance-development model and glossary, the Discover & Play media catalog, player, and lesson embeds, Resistome Quest as an isolated lazy-loaded feature, the redesigned intro screens (shared living backdrop, welcome, centred sign-in card), the Showcase tour, and the author credit line, followed by the fixes and documentation that came out of re-measuring them.

The competition-window features named above are the substantial additions to this repository, and the pre-existing foundation is disclosed here rather than presented as new.

## Development approach and AI use

We used AI tools deliberately and kept the decisions human.

Tools and what each one was for:

- Qoder (AI coding assistant): implementation work in this repository, refactoring, test writing, and the git operations behind the commits.
- Google AI Studio: prototyping Resistome Quest as a standalone game before it was rebuilt as an isolated feature inside the application.
- Google Flow: short scientific animation clips, which were then trimmed and encoded locally with an ordinary command-line media toolchain. The clips and their posters are listed under "Assets to verify" because the repository records no provenance for them.
- Claude: planning, prompt drafting, and writing support for documentation and interface copy.

Our own role: the concept, scope, and scientific framing were ours, as was the choice of subject, the One Health structure, the character roles for NOVA and ROVI, the art direction, and the story tone. We were the primary software developer for the application, decided what tool output to keep or reject, ran the checks and the manual walkthroughs, and made every final decision, including the ones that left a licence unselected and a deployment unpublished.

What the AI assistance contributed: code generation and refactoring, drafting text in English and Urdu, illustration and animation scaffolding, and source-metadata checking against public records.

Where that stops short: AI-assisted checking is not independent validation, and the scientific content has not been reviewed by an independent expert. Simulated values are labelled as simulated in the application. There is no runtime AI: the finished application makes no AI call and no network call while running.

## Educational disclaimer

ResistomeView is for learning and scientific literacy only. It does not diagnose infections, report clinical susceptibility, prescribe treatment, or replace professional judgement. Values simulated for teaching (MIC values, comparison indices, conceptual case organisms, and every figure in Resistome Quest) are labelled as simulated in the application. The presence of a resistance gene does not by itself establish phenotypic or clinical resistance. Always consult current source records, validated laboratory methods, and qualified clinical or veterinary guidance.

## Author

Aden Sarwar. The interface carries the same credit in the application footer and on the game's title and verdict screens, in both languages.

## Third-party libraries, assets and attribution

Runtime libraries, with each licence read from that package's own `node_modules/<pkg>/package.json`, not from a website or a lockfile summary:

| Package | Version | Licence | Role |
| --- | --- | --- | --- |
| react | 18.3.1 | MIT | interface runtime |
| react-dom | 18.3.1 | MIT | DOM rendering |
| react-router-dom | 7.18.7 | MIT | routing and the lazy-loaded quest route |
| recharts | 2.15.4 | MIT | dashboard and One Health charts |
| lucide-react | 0.468.0 | ISC | interface icons |

Build and test tooling, same method, development only and not shipped to the visitor: vite 6.4.6 (MIT), @vitejs/plugin-react 4.7.0 (MIT), typescript 5.7.3 (Apache-2.0), tailwindcss 3.4.19 (MIT), postcss 8.5.33 (MIT), autoprefixer 10.7.0 (MIT), vitest 5.1.2 (MIT), @types/react 18.3.32 (MIT), @types/react-dom 18.3.7 (MIT).

### Bundled assets

| Asset | Count | Source | Licence |
| --- | --- | --- | --- |
| `public/fonts/inter-latin.woff2`, `inter-latin-ext.woff2`, `inter-greek.woff2` | 3 files | Google Fonts, Inter 400-700 variable, latin / latin-ext / greek subsets | SIL Open Font License 1.1 |
| `public/fonts/noto-nastaliq-urdu-arabic.woff2` | 1 file | Google Fonts, Noto Nastaliq Urdu 400-700 variable, arabic subset | SIL Open Font License 1.1 |
| `public/favicon.svg` | 1 file | Authored in this repository (commit `04f9d96`), drawn in the project palette, referenced from `index.html` | Project work, no third-party source recorded |
| Interface icons | n/a | lucide-react components, including the `Dna` glyph used by the logo mark | ISC |
| Nova, Rovi, quest characters, scene backgrounds | n/a | Inline SVG written in this project's components and scenes | Project work |
| Quest chimes | n/a | Generated at runtime through the Web Audio API, no audio file, no autoplay | Project work |
| Charts | n/a | Rendered by recharts from the bundled datasets | MIT (library) |

The fonts are self-hosted and declared through `@font-face` in `src/index.css`, so the application makes no outbound font request. `public/fonts/README.md` records the subsets, the reason the Greek subset is kept, and how to refresh one.

### Assets to verify

- Five MP4 animations in `public/videos/` (56,882,784 bytes in total) and five PNG posters in `public/posters/` (4,787,071 bytes) were added by commit `efaacdf` on 28 November 2026. The repository records no author, creation date, input assets, tool, or reuse condition for them, and the internal review checklist carries the same gap as an open item. Until the owner documents that provenance they are treated as unverified for redistribution, and they are one reason no licence has been selected for this project.

## Licence

No licence has been selected for this project yet, and no licence file exists in the repository. A layer-by-layer comparison of the options, and the rights questions that have to be settled before one is chosen, is recorded internally in `docs/BRAND_AND_RELEASE_READINESS.md` section 9.

## Internal documentation

The following files exist in `docs/` in the private repository. They are working records rather than part of the public submission, and are available to evaluators on request:

- docs/PHASE_2_VALIDATION_REPORT.md: functional validation (test results, runtime checks, fixes, and open items).
- docs/PHASE_3A_UX_REPORT.md: user-experience record (Simple/Scientific views, ROVI and Nova guidance, workspace storage behaviour, motion control).
- docs/PRODUCT_TRANSFORMATION_REPORT.md: the bilingual, investigation-workspace, and visual redesign stages, with the evidence behind each claim.
- docs/I18N_CONVENTIONS.md: how English and Urdu are structured, and the rules a component must follow to stay readable in Nastaliq.
- docs/BRAND_AND_RELEASE_READINESS.md: brand, text safeguards, build and test state, accessibility coverage, and the licensing comparison that deliberately selects nothing.
- docs/COMPETITIVE_POSITIONING.md: how the tool relates to public AMR databases, and what is actually bundled.
- docs/DEPLOYMENT_READINESS.md: hosting audit and recommendation. Nothing is published without the owner's approval.
- docs/SCIENTIFIC_REVIEW_CHECKLIST.md: checklist prepared for a future independent scientific reviewer; it is not evidence of review.
- docs/TEST_DATA_PROVENANCE.md: provenance and review status of the bundled references and simulated values.
