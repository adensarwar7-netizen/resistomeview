# ResistomeView: One Health AMR & Molecular Mechanism Explorer

ResistomeView is an offline educational explorer for antimicrobial resistance (AMR), molecular mechanisms, and One Health context. It is a teaching environment, not a clinical database, a diagnostic tool, or a prescribing aid.

## Problem and educational purpose

Understanding antimicrobial resistance means connecting a resistance finding to its genes, its molecular mechanisms, and its context across human, animal, and environmental health. ResistomeView brings those layers together in one offline application, written in plain language first, with the full scientific view one click away. Its purpose is education and scientific literacy for students and curious readers.

## What a visitor can do

- Sign in to a demo session with one of four roles: Microbiology Student, Researcher, One Health Analyst, or Guest / Evaluator. Email is demo-only and stays in the browser tab.
- See a short welcome introduction with Nova, the on-screen guide character, once per browser session. It can be skipped, and replayed at any time from the "Replay welcome intro" button in the sidebar.
- Open Demo Mode from the "Explore Demo" button in the sidebar and choose one of three options:
  - Guided Tour: Nova leads a tour through the real application screens, about 2 to 3 minutes.
  - Quick Tour: the shortest useful path through the main capabilities, about 45 to 60 seconds.
  - Explore Independently: open the prepared demo environment without starting a tour.
  Demo Mode runs entirely in the browser on the local demo workspace and makes no external requests.
- Switch between Simple View (plain language, default) and Scientific View (identifiers, datasets, charts, metadata, and references inline) with the Simple | Scientific control in the header. The choice is remembered per workspace.
- Use the ROVI in-app guide: a robot helper that leads short tours of each page from the "Guide me" button in the header. Tours act only when the visitor clicks, and guidance can be disabled per workspace.
- Explore a dashboard with summary metrics and charts, three case studies (ESBL resistance, environmental AMR surveillance, efflux pumps), a gene library of eight resistance determinants (blaCTX-M, blaTEM, blaSHV, mecA, vanA, tetA, sul1, acrB) with search, filters, and evidence panels, and six molecular mechanisms as step-through diagrams.
- Follow how resistance develops on a five-step introductory model ("How resistance develops"), and look up terms as you go in the glossary of 15 definitions.
- Work in the Investigation workspace: choose one of four investigation topics, build an evidence map of 22 nodes, and keep the analysis in the browser.
- Compare human, animal, and environmental sectors in the One Health observatory, and read the stewardship section (WHO AWaRe concepts) with a clearly labelled simulated MIC and breakpoint comparison.
- Read the whole application in English or Urdu. Every interface string has an Urdu counterpart (1021 of 1021, measured by `npm run check:i18n`), and Urdu renders right-to-left in Nastaliq throughout, including the charts' labels and tooltips. Gene symbols, Latin organism names, and MIC notation stay in Latin script inside Urdu sentences, as scientific convention requires.
- Check 27 reference records, each with a verification status, review date, and limitations.
- Save work to local guest workspaces: bookmarks, notes, analyses, history, and preferences stay in the browser under an rvw- identifier. The workspace panel can restore a workspace by its identifier or clear one workspace without touching the others.
- Turn non-essential animation on or off in the header; the application also respects the operating system reduced-motion preference.

All content is bundled with the application: no account server, API key, or dataset download is involved. External reference links open only when the visitor clicks them.

## Demo link

Not published yet. A demo or deployment link will be added here once the project owner approves publication.

## Technology

- React 18 with TypeScript, built with Vite 6
- Tailwind CSS 3 for styling, React Router 7 for navigation
- Recharts 2 for charts, lucide-react for icons
- Vitest 5 for tests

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

No environment variables, backend, or database are required.

## AI use and third-party attribution

AI tools assisted development of this project (code, content drafting, and source-metadata checking). AI-assisted checking is not independent validation, and the scientific content has not yet received independent expert review. Scientific claims are linked to public sources and qualified with limitations; nothing was fabricated.

Third-party runtime libraries, with licences verified from each package's own metadata:

| Library | Licence |
| --- | --- |
| react | MIT |
| react-dom | MIT |
| react-router-dom | MIT |
| recharts | MIT |
| lucide-react | ISC |

## Educational disclaimer

ResistomeView is for learning and scientific literacy only. It does not diagnose infections, report clinical susceptibility, prescribe treatment, or replace professional judgement. Values simulated for teaching (MIC values, comparison indices, conceptual case organisms) are labelled as simulated in the application. The presence of a resistance gene does not by itself establish phenotypic or clinical resistance. Always consult current source records, validated laboratory methods, and qualified clinical or veterinary guidance.

## Author

Aden Sarwar.

## Licence

No licence has been selected for this project yet, and no licence file exists in the repository. A layer-by-layer comparison of the options, and the rights questions that have to be settled before one is chosen, is recorded internally in `docs/BRAND_AND_RELEASE_READINESS.md` section 9.

## Internal documentation

The following files are kept in the private repository and are not part of the public submission:

- docs/PHASE_2_VALIDATION_REPORT.md: internal functional validation report (test results, runtime checks, fixes, and open items).
- docs/PHASE_3A_UX_REPORT.md: internal user-experience report (Simple/Scientific views, ROVI and Nova guidance, workspace storage behaviour, motion control).
- docs/PRODUCT_TRANSFORMATION_REPORT.md: record of the bilingual, investigation-workspace, and visual redesign stages, with the evidence behind each claim.
- docs/I18N_CONVENTIONS.md: how English and Urdu are structured, and the rules a component must follow to stay readable in Nastaliq.
- docs/BRAND_AND_RELEASE_READINESS.md: brand, text safeguards, build and test state, accessibility coverage, and a licensing comparison that deliberately selects nothing.
- docs/COMPETITIVE_POSITIONING.md: how the tool relates to public AMR databases, and what is actually bundled.
- docs/DEPLOYMENT_READINESS.md: hosting audit and recommendation. Nothing is published without the owner's approval.
- docs/DEMO_VIDEO_SCRIPT.md and docs/DEMO_VIDEO_STORYBOARD.md: planned demo recording.
- docs/SCIENTIFIC_REVIEW_CHECKLIST.md: checklist prepared for a future independent scientific reviewer; it is not evidence of review.
- docs/TEST_DATA_PROVENANCE.md: provenance and review status of the bundled references and simulated values.
- docs/README_MINIMISATION_NOTES.md: record of what was removed from the public README and where it now lives.
