# README Minimisation Notes

Date: 2026-11-27. Internal document. Not part of the public submission.

## Purpose

The public README.md was reduced to the minimum disclosure a hackathon submission needs. This file records what was removed, what was kept, and where the removed material still lives.

## Rulebook search result

No hackathon rulebook, submission guideline, or judging-criteria document exists in this repository. A filename search for rulebook, rules, submission, guidelines, judging, and hackathon patterns found nothing outside node_modules, and a content search of README.md and docs/*.md found no quoted requirements. The minimisation therefore follows general minimum-necessary disclosure, not any event-specific rules. No requirements were invented.

## Removed from the public README

Nothing was deleted from the repository; the material below was removed from README.md only and remains in docs/.

1. Phase status lines with internal dates (Phase 2 validation, Phase 3A transformation, review pending). Now referenced only via docs/PHASE_2_VALIDATION_REPORT.md, docs/PHASE_3A_UX_REPORT.md, and docs/SCIENTIFIC_REVIEW_CHECKLIST.md.
2. Scientific data internals: bundled TypeScript content model, evidence classification values (established, context-dependent, illustrative), reference metadata fields, and the reviewer-approval status discussion. Lives in docs/TEST_DATA_PROVENANCE.md and docs/SCIENTIFIC_REVIEW_CHECKLIST.md.
3. Workspace model and privacy boundaries section: localStorage key names (resistomeview.workspace.v1 and the workspace index key), sessionStorage usage, last-write-wins semantics, load-validation and rejection behaviour, and the explicit statement that workspace separation is not secure authentication. This is security configuration detail that could expose weaknesses. Lives in docs/PHASE_2_VALIDATION_REPORT.md and docs/PHASE_3A_UX_REPORT.md. The public README keeps only the user-facing fact that workspaces are browser-local.
4. Phase 2 validation status: test counts, tsc, build, and npm audit results, the runtime-check list, the internal bug-fix history (deep-link search, mecA wording, reference corrections), and the outstanding-items list. Lives in docs/PHASE_2_VALIDATION_REPORT.md.
5. Phase 3A section internals: guidance engine file paths (src/lib/guidance.ts), data-rovi identifier scheme, positioning from measured element rectangles, ROVI state counts, schemaVersion and migration notes, disclosure-control names, and test totals. Lives in docs/PHASE_3A_UX_REPORT.md. The public README keeps only the visitor-facing description of Simple/Scientific views, ROVI, Nova, Demo Mode, and motion control.
6. The statement that import/export is not implemented and that multi-tab concurrent editing was not tested. These are internal limitation notes; the multi-tab issue is additionally documented as found and fixed in docs/PHASE_3A_UX_REPORT.md.
7. Repository housekeeping notes (no lint script, no remote configured, npm audit command). Development-process detail with no place in a public submission.

## Kept in the public README

- Project name and short description; problem and educational purpose.
- Visitor-facing capabilities, including Demo Mode with its three choices (Guided Tour, Quick Tour, Explore Independently), the welcome screen and its sidebar replay button, the ROVI in-app guide, the Simple | Scientific switch, and local guest workspaces.
- Technology stack (framework level only), real npm scripts including npm test and npm run check:text.
- A demo-link placeholder stating the link will be added once the owner approves publication. No URL was invented.
- AI-use disclosure and third-party library attribution. Licences (react MIT, react-dom MIT, react-router-dom MIT, recharts MIT, lucide-react ISC) were verified by reading each package's node_modules/<pkg>/package.json.
- Educational disclaimer: not a diagnostic or clinical decision tool; simulated values are labelled; gene presence does not equal clinical resistance; no independent expert review yet.
- Author (Aden Sarwar) and a licence line stating honestly that no licence has been selected (no LICENCE file exists in the repository).
- An Internal documentation section listing the docs/ files by name, with a note that they stay in the private repository.

## Repository visibility

Repository visibility was NOT changed. The repository remains private, no remote publishing, deployment, or visibility action was taken, and none is implied by this edit. Making the source public, publishing a demo link, or choosing a licence would each require the owner's explicit decision.
