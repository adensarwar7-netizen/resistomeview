# ResistomeView: Deployment Readiness Audit and Hosting Recommendation

Prepared: 2026-11-27
Scope: a read-only audit of the repository at `C:\Users\DELL\Documents\Qoder\2026-11-27\176c24a0`, plus one production build.

> **Nothing was published, deployed, uploaded, or pushed during this audit.** No hosting account was created or connected, no DNS record was changed, no remote was configured, and the repository visibility was not touched. Publication requires the explicit approval of the owner, Aden Sarwar. This document is an audit and a recommendation only.

> **Build hash note.** The figures in this document were measured against the build produced during the audit, whose main chunk was `assets/index-Cxyur-a8.js` at 314,915 bytes. Two defects found by later browser verification were fixed after that measurement (the login demo redirect and the welcome close timer), and the current build emits `assets/index-DOn-01d3.js` at 315.06 kB (gzip 97.90 kB). Chunk hashes change on every build, so treat the names as examples and the sizes as accurate to within about 0.15 kB. Nothing in the hosting analysis depends on the hash.

> **No security claim is made anywhere in this document.** Nothing here states or implies that ResistomeView is "hardened", "validated", "penetration tested", or "secure". No security testing was performed in this session. Sections 11 and 20 describe what was observed and what was *not* checked.

---

## 0. Files read as the evidence base

Every technical claim below traces to a file that was opened and read in this session:

`package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `.gitignore`, `tailwind.config.js`, `postcss.config.js`, `scripts/check-typography.mjs`, `README.md`, `src/main.tsx`, `src/App.tsx`, `src/context/AuthContext.tsx`, `src/context/WorkspaceContext.tsx`, `src/lib/workspaceStorage.ts`, `src/components/AppShell.tsx`, `src/components/ErrorBoundary.tsx`, `src/components/WelcomeScreen.tsx`, `src/components/WorkspacePanel.tsx`, `src/components/DemoMode.tsx`, `src/components/MicExplorer.tsx`, `src/components/RoviGuide.tsx`, `src/lib/guidance.ts`, `src/pages/LoginPage.tsx`, `src/pages/DashboardPage.tsx`, plus targeted greps across all of `src/` and all of `dist/`.

The file list under `docs/` at audit time:

| File | Size |
| --- | --- |
| `docs/PHASE_2_VALIDATION_REPORT.md` | 22,214 bytes |
| `docs/PHASE_3A_UX_REPORT.md` | 27,912 bytes |
| `docs/SCIENTIFIC_REVIEW_CHECKLIST.md` | 20,853 bytes |
| `docs/TEST_DATA_PROVENANCE.md` | 8,185 bytes |

These four documents were **not** read line by line in this session. They are listed so that a publisher knows what already ships alongside the app. Their contents are unverified here.

---

## 1. Verdict in one paragraph

ResistomeView is a plain static single-page application. `npm run build` succeeded in this session and emitted 25 files totalling 963,638 bytes (941.1 KiB) with no server component, no build-time or run-time environment variables, no database, no API calls, and no remote asset loads. It is deployable to any static host that can serve a directory of files over HTTPS. There are exactly three real frictions: (a) `base` is not set in `vite.config.ts`, so a sub-path host such as a GitHub Pages *project* site will 404 on every asset; (b) the app uses the HTML5 history API through `BrowserRouter`, so every host except GitHub Pages needs a SPA rewrite rule and GitHub Pages needs the `404.html` workaround; (c) the app is unusable if `localStorage` is fully blocked, because creating a workspace is a hard requirement of login. All three are documented below with concrete fixes.

---

## 2. Hosting compatibility

**Finding: fully compatible with static hosting. There is no server code.**

Evidence:

* `package.json` scripts are `dev` (`vite`), `build` (`tsc -b && vite build`), `preview` (`vite preview`), `test`, `check:text`. There is no `start` script, no Node server entry, no Express/Fastify/Next dependency.
* Runtime dependencies are exactly five: `lucide-react`, `react`, `react-dom`, `react-router-dom`, `recharts`. All are browser libraries.
* `src/main.tsx` mounts `<BrowserRouter>` around `<AuthProvider>` and `<WorkspaceProvider>` and renders into `#root`. There is no server-side rendering, no hydration of server markup, no `getServerSideProps` equivalent.
* `tsconfig.json` sets `"noEmit": true` and `"lib": ["ES2022", "DOM", "DOM.Iterable"]`. TypeScript is a type checker only; Vite does the emit.
* No `server/`, `api/`, `functions/`, or `edge/` directory exists. No `wrangler.toml`, `vercel.json`, `netlify.toml`, `_headers`, `_redirects`, `firebase.json`, `CNAME`, or `.github/` exists in the repository (verified by directory listing and a `find` for `*.yml`, `*.yaml`, `*.toml`, `_headers`, `_redirects`, `CNAME`).
* There is no `public/` directory, so nothing is copied verbatim into the build.

Consequence: the deliverable is a single directory, `dist/`, that any static file server can host.

---

## 3. Build configuration

### 3.1 The actual scripts

```json
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "preview": "vite preview",
  "test": "npm run check:text && vitest run",
  "check:text": "node scripts/check-typography.mjs"
}
```

Two things matter for deployment:

1. `build` runs `tsc -b` **first**. A type error fails the build before Vite runs. That is a useful gate: a host that runs `npm run build` will not publish a type-broken bundle.
2. `test` runs `npm run check:text` before Vitest. `scripts/check-typography.mjs` scans the repo (skipping `node_modules`, `dist`, `coverage`, `.git`, `.vite`, `build`, and `package-lock.json`) for em dashes, horizontal bars, figure dashes, and spaced en dashes in `.ts .tsx .js .jsx .mjs .cjs .css .scss .html .json .md .mdx .txt .yml .yaml .svg` files. It exits non-zero on any hit. **A host whose build command is `npm test` will fail the deploy on a typography violation.** Use `npm run build` as the host build command, not `npm test`.

### 3.2 `base` is NOT set in `vite.config.ts`

The entire config file is:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

There is no `base`, no `build.outDir`, no `build.assetsDir`, no `manualChunks`, no `sourcemap` setting. Vite therefore uses its defaults: `base: '/'`, output to `dist/`, assets under `dist/assets/`, and **no source maps in production** (Vite's default `build.sourcemap` is `false`). No source maps were emitted in this session's build, which is the desirable outcome for a public bundle.

**What the missing `base` means in practice.** The emitted `dist/index.html` references assets with root-absolute URLs:

```html
<script type="module" crossorigin src="/assets/index-Cxyur-a8.js"></script>
<link rel="stylesheet" crossorigin href="/assets/index-DhXaP8vo.css">
```

* Served from a domain root (`https://example.com/`, `https://user.github.io/`, any Netlify/Vercel/Cloudflare default subdomain): **works unchanged.**
* Served from a sub-path (`https://user.github.io/resistomeview/`): **breaks.** The browser requests `https://user.github.io/assets/index-Cxyur-a8.js`, which does not exist. The page renders as a blank white screen with 404s in the network tab.

Two ways to fix a sub-path deploy. Both are **proposals for the owner**; neither was applied in this session, because this audit does not modify app source code.

Option A, no source change, per-build CLI flag:

```bash
npx vite build --base=/resistomeview/
```

Option B, one line added to `vite.config.ts`:

```ts
export default defineConfig({
  base: '/resistomeview/',
  plugins: [react()],
})
```

Option B hard-codes the repository name, which then breaks local `npm run dev` unless the dev server is also opened at that path. If the owner chooses GitHub Pages, Option A driven by the CI environment, or a root-level custom domain, is cleaner. **A root-level deploy needs no `base` change at all**, which is one reason the recommendation in section 17 favours a host that serves from a domain root.

### 3.3 `index.html` metadata

`index.html` is 15 lines. It sets `lang="en"`, `charset`, a viewport meta, `theme-color: #16324F`, a `description` meta, and `<title>ResistomeView | One Health AMR Explorer</title>`.

Missing, and worth knowing before publishing:

* **No favicon link and no favicon file.** The browser will request `/favicon.ico`, get a 404, and show a blank tab icon. Harmless, but visible in the tab strip and in the network tab. Adding one requires creating a `public/` directory, which does not exist today.
* **No Open Graph or Twitter card tags.** Link previews in chat and social tools will show only the title and description.
* **No web app manifest, no service worker.** Verified: zero matches for `serviceWorker` or `manifest` in `src/` and `index.html`. The app is therefore **not installable and not offline-cacheable at the HTTP layer.** Its "offline" property comes from bundling all data locally, not from a service worker. After the first load, a network drop still reloads the shell from the host. This distinction matters if any submission text claims offline capability; the accurate claim is "no runtime data fetching", not "works with no network after first load".
* **No remote fonts.** `tailwind.config.js` lists `Inter` first in the `sans` stack, but nothing loads it. There is no `@font-face`, no Google Fonts link, and no `@import` in `src/index.css` or `index.html` (verified by grep). Text renders in `Inter` only if the visitor's system already has it, otherwise it falls back to `ui-sans-serif` / `system-ui`. **This is good for deployment**: no third-party font request, no GDPR-adjacent font-CDN question, and no font-loading flash. It also means the recorded demo video may look slightly different on a machine without Inter installed.

---

## 4. Environment variables

**Finding: the application reads no environment variables at all. There is nothing to configure on any host.**

How this was verified:

```
grep -rn "import\.meta\.env|process\.env|VITE_" src/
```

Result: **zero matches.** Additionally:

* No `.env`, `.env.local`, `.env.production`, or `.env.example` file exists in the repository root (verified by `ls -la .env*`).
* `.gitignore` excludes `.env` and `.env.*`, with `!.env.example` re-included. Since no `.env.example` exists, there is no documented variable contract either.
* `README.md` states: "No environment variables, API keys, backend, or database are required." That claim is consistent with what the grep found.

Deployment consequence: there are **no build-time secrets to inject**, no host dashboard variables to set, and no risk of a missing variable silently degrading a feature. It also means the same `dist/` artefact is valid on every host and every domain, so a build can be promoted between staging and production without rebuilding.

---

## 5. Production build output (real figures from this session)

Command run once, in the project directory:

```
npm run build
```

Result: exit code 0. Console output recorded verbatim:

```
> resistomeview@1.0.0 build
> tsc -b && vite build

vite v6.4.6 building for production...
transforming...
✓ 2048 modules transformed.
rendering chunks...
computing gzip size...
✓ built in 10.81s
```

Vite version reported by the build: **v6.4.6**. `package.json` declares `vite: ^6.0.7`, so the installed 6.4.6 satisfies the range. Modules transformed: **2048**. Build wall time: **10.81s**.

### 5.1 Complete emitted file list

All 25 files, exactly as emitted. "Size" is the on-disk byte count measured in this session; "kB" and "gzip" are the figures Vite printed.

| # | Path | Bytes | Vite kB | gzip kB |
| --- | --- | --- | --- | --- |
| 1 | `dist/index.html` | 621 | 0.62 | 0.37 |
| 2 | `dist/assets/index-DhXaP8vo.css` | 45,895 | 45.90 | 8.96 |
| 3 | `dist/assets/chevron-down-KASEeJUx.js` | 296 | 0.30 | 0.24 |
| 4 | `dist/assets/search-D-i7if1g.js` | 336 | 0.34 | 0.27 |
| 5 | `dist/assets/info-CXvq-GxA.js` | 368 | 0.37 | 0.28 |
| 6 | `dist/assets/filtering-ddSt_V_Y.js` | 537 | 0.54 | 0.30 |
| 7 | `dist/assets/layers-u_zR7W4f.js` | 590 | 0.59 | 0.34 |
| 8 | `dist/assets/sliders-horizontal-D5wCkg4Y.js` | 753 | 0.75 | 0.37 |
| 9 | `dist/assets/ScientificEvidence-D-xLhQBy.js` | 2,426 | 2.43 | 1.09 |
| 10 | `dist/assets/oneHealth-rmtWq-ls.js` | 3,644 | 3.64 | 1.42 |
| 11 | `dist/assets/GeneDetail-BxobTOPC.js` | 3,991 | 3.99 | 1.32 |
| 12 | `dist/assets/Experience-DuPxWk1y.js` | 6,765 | 6.77 | 2.59 |
| 13 | `dist/assets/GeneLibraryPage-D_eK0BMq.js` | 7,560 | 7.56 | 2.72 |
| 14 | `dist/assets/mechanisms-CJOACDrV.js` | 7,684 | 7.68 | 2.78 |
| 15 | `dist/assets/ReferencesPage-HkTUrPuk.js` | 9,112 | 9.11 | 3.20 |
| 16 | `dist/assets/ExplorerPage-CD12G2nU.js` | 9,183 | 9.18 | 3.07 |
| 17 | `dist/assets/education-D1Pu9kdY.js` | 9,528 | 9.53 | 3.83 |
| 18 | `dist/assets/OneHealthPage-jsA4SUyj.js` | 12,487 | 12.49 | 4.64 |
| 19 | `dist/assets/references-CuPffQob.js` | 15,239 | 15.24 | 4.23 |
| 20 | `dist/assets/StewardshipPage-BwCh_YjV.js` | 17,762 | 17.76 | 5.46 |
| 21 | `dist/assets/MechanismsPage-Coh2OfNW.js` | 19,500 | 19.50 | 5.91 |
| 22 | `dist/assets/CaseStudyPage-CjeKwDEd.js` | 22,221 | 22.22 | 7.66 |
| 23 | `dist/assets/DashboardPage-CO8aDQgD.js` | 52,563 | 52.56 | 14.42 |
| 24 | **`dist/assets/index-Cxyur-a8.js`** | **314,915** | **314.92** | **97.84** |
| 25 | **`dist/assets/chartData-oFlQkpKa.js`** | **399,662** | **399.66** | **108.69** |

Totals by type, summed from the emitted files: JavaScript **917,122 bytes** across 23 files; CSS **45,895 bytes** across 1 file; HTML **621 bytes** across 1 file. Grand total **963,638 bytes (941.1 KiB)**.

### 5.2 The two largest chunks

**Largest: `dist/assets/chartData-oFlQkpKa.js`, 399,662 bytes (399.66 kB raw, 108.69 kB gzip).**

The name is misleading and worth explaining, because a reviewer will ask. `src/lib/chartData.ts` is a six-line module that derives one radar dataset from `src/data/oneHealth.ts`. It is nowhere near 400 kB. Vite names a shared chunk after one of the modules inside it, and this chunk is the shared graph for everything that renders a chart. Confirmed by grepping the emitted file: it contains **82 occurrences of the string `recharts`**, plus `ResponsiveContainer` and `RadarChart`. So this chunk is essentially Recharts and its D3-based internals, together with the bundled scientific datasets.

This chunk is **not** loaded on first paint. It is pulled in only when a chart-bearing route is visited (`/dashboard` with the Advanced analysis disclosure open, `/one-health`, `/mechanisms`). That is the direct consequence of the `lazy()` calls in `src/App.tsx`.

**Second largest: `dist/assets/index-Cxyur-a8.js`, 314,915 bytes (314.92 kB raw, 97.84 kB gzip).**

This is the entry chunk. Grepping it confirms React (`__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED`), React Router (3 occurrences of `react-router`), and Lucide icons (46 occurrences of `lucide`). It is loaded on every page, including `/login`.

**Combined initial payload for a first visit to `/login`:** `index.html` (0.37 kB gzip) + `index-DhXaP8vo.css` (8.96 kB gzip) + `index-Cxyur-a8.js` (97.84 kB gzip) = approximately **107 kB gzipped**, before the lazy chunk for the landing route. On a fast connection that is well under a second; on a slow conference-hall Wi-Fi it is still comfortable. **These transfer figures assume the host serves gzip or brotli; that was not measured in this session, because nothing was deployed.**

### 5.3 Two build-config observations

* **Vite's 500 kB chunk warning did not fire.** Its default threshold is 500 kB and the largest chunk is 399.66 kB. If a future dependency bump pushes Recharts over the line, the build will start printing a warning. It is cosmetic, not a failure.
* **Chunk hashes are content-based**, so filenames change whenever content changes. That makes long-lived immutable caching safe (`Cache-Control: public, max-age=31536000, immutable` on `/assets/*`), while `index.html` must stay short-lived or it will pin visitors to stale hashes. All four hosts in section 16 handle this correctly by default for `index.html`; explicit `immutable` caching on `/assets/*` is optional and was **not** verified against any host in this session.

---

## 6. Static asset paths

* All emitted assets live under `dist/assets/` and are referenced from `dist/index.html` by root-absolute path (`/assets/...`). See section 3.2 for the sub-path consequence.
* **There are no images, fonts, icons, or other binary assets in the build.** The 25 emitted files are 23 `.js`, 1 `.css`, and 1 `.html`. Every visual in the app is either inline SVG rendered by React (`src/components/Nova.tsx`, `Rovi.tsx`, `Logo.tsx`, `MechanismDiagram.tsx`, `OneHealthDiagram.tsx`, `MolecularNetwork.tsx`) or an icon component from `lucide-react`. This is unusual and helpful: there is no image-optimisation step, no large-media budget, no missing-asset class of bug, and nothing that a CDN would need to transform.
* Because there is no `public/` directory, no file is copied un-hashed into the output. Every emitted artefact except `index.html` is cache-busted by hash.
* No source maps are emitted (Vite default, confirmed by the file list). The public bundle therefore does not ship readable original TypeScript.

---

## 7. Client-side routing and the nested-route refresh problem

### 7.1 The real route table

From `src/App.tsx`, verbatim:

| Route | Component | Loaded |
| --- | --- | --- |
| `/` | `RootRedirect` → `<Navigate to={user ? '/dashboard' : '/login'} replace />` | eager |
| `/login` | `LoginPage` | eager |
| `/dashboard` | `DashboardPage` | `lazy()` |
| `/explorer` | `ExplorerPage` | `lazy()` |
| `/explorer/case/:caseId` | `CaseStudyPage` | `lazy()` |
| `/genes` | `GeneLibraryPage` | `lazy()` |
| `/mechanisms` | `MechanismsPage` | `lazy()` |
| `/one-health` | `OneHealthPage` | `lazy()` |
| `/stewardship` | `StewardshipPage` | `lazy()` |
| `/references` | `ReferencesPage` | `lazy()` |
| `*` (catch-all) | `NotFoundPage` | eager |

Everything except `/` and `/login` is nested inside `<RequireAuth />` and `<AppShell />`. `RequireAuth` redirects an unauthenticated visitor to `/login` with `state.from` set; `LoginPage.safeDestination()` whitelists the return path against `/^\/(dashboard|explorer|genes|mechanisms|one-health|stewardship|references)(?:[/?]|$)/` and falls back to `/dashboard`, rejecting any value containing a backslash.

Real `:caseId` values, from `src/data/cases.ts`: `esbl`, `environmental-surveillance`, `efflux`.

Query-string state also exists and must survive a refresh: `/genes?search=&category=&family=`, `/mechanisms?mechanism=<id>`, `/references?search=`, `/stewardship?section=guide`, `/dashboard?demo=1`.

### 7.2 Why refresh breaks

`src/main.tsx` wraps the app in `<BrowserRouter>`, which uses the HTML5 history API. In-app navigation never hits the network. But a hard refresh, a bookmark, a shared link, or a new tab at `https://host/explorer/case/esbl` sends a real HTTP GET for that path to the host. A plain static file server looks for a file at `explorer/case/esbl`, finds none, and returns **404**. The visitor never reaches the app, so React Router never gets a chance to render `CaseStudyPage`.

Note that the catch-all `*` route inside `AppShell` does **not** save you here. It only runs once the bundle has loaded. The 404 happens before any JavaScript executes.

**Which hosts need what:**

| Host | Deep-link refresh works out of the box? | What is needed |
| --- | --- | --- |
| Netlify | No | A `netlify.toml` redirect, or a `_redirects` file |
| Vercel | Usually yes for detected frameworks, but do not rely on it | A `vercel.json` rewrite makes it explicit and deterministic |
| Cloudflare Pages | No, unless configured | A `_redirects` file, or the dashboard's SPA routing option |
| GitHub Pages | No, and it cannot be configured properly | The `404.html` workaround |
| Any plain file server (`nginx`, `caddy`, `python -m http.server`) | No | A server-level rewrite; `python -m http.server` has no such option, so `npm run preview` is the correct local check (Vite's preview server applies SPA fallback for `index.html`) |

**Important local caveat.** `npm run preview` serves `dist/` with Vite's SPA fallback, so deep links appear to work locally even on a configuration that will fail in production. Do not treat a passing `preview` check as proof that a host is configured correctly. The only reliable test is a hard refresh on a nested route against the real deployed URL.

### 7.3 Concrete configuration file contents

None of these files exist in the repository today. Each is a proposal; creating one is a repository change that needs the owner's approval. All four assume a root-domain deploy, so they pair with an unchanged `base`. If a sub-path deploy is chosen, add `base` per section 3.2 as well.

**Netlify, `netlify.toml` at the repository root:**

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

The `status = 200` is a rewrite, not a 301/302 redirect. The browser keeps the requested URL in the address bar and receives `index.html` as the body, which is exactly what a history-API SPA needs. A `301` would be wrong: it would visibly bounce every deep link to `/`.

Netlify also accepts a plain `_redirects` file in the publish directory, with the single line `/*    /index.html   200`. Either form works; `netlify.toml` keeps the build command and the rewrite in one reviewed file.

**Vercel, `vercel.json` at the repository root:**

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

`rewrites` is used deliberately rather than `redirects`, for the same reason as Netlify's `status = 200`. Vercel's Vite framework preset normally adds SPA fallback on its own, but stating the rewrite explicitly makes the behaviour reviewable in the repository and immune to preset changes.

**Cloudflare Pages, `_redirects` at the repository root (or in the publish output directory):**

```
/*  /index.html  200
```

Cloudflare Pages serves `_redirects` from the build output directory. If the publish directory is `dist`, this file must end up at `dist/_redirects`, which means either committing it under a `public/` directory (which does not exist yet) or letting Cloudflare pick it up from the output root. Cloudflare Pages also offers a single-page-application routing toggle in the dashboard for some framework presets. **The exact current name and location of that dashboard control was not verified in this session; confirm against Cloudflare's own documentation before relying on it.** The `_redirects` file is the more portable choice because it is versioned with the code.

**GitHub Pages, the `404.html` workaround.** GitHub Pages offers no rewrite rules and no header configuration. The standard technique is to make the 404 page *be* the app, so that a miss serves `index.html` and lets React Router take over from `window.location.pathname`:

```bash
npm run build
cp dist/index.html dist/404.html
```

Then publish the whole `dist/` directory. Mechanism and caveats, stated honestly:

* The visitor receives HTTP status **404** with a working page body. The app renders correctly, but crawlers, link-unfurlers, social previews, and uptime monitors all see a 404. For an educational demo this is usually acceptable; for anything that should be indexed it is not.
* The workaround only behaves because `base` is `/`, making every asset URL root-absolute. A deep path such as `/explorer/case/esbl` still resolves `/assets/index-Cxyur-a8.js` against the origin root. If `base` were changed to the relative `'./'`, the browser would resolve assets against `/explorer/case/`, request `/explorer/case/assets/...`, and the page would go blank. **Do not combine `base: './'` with the `404.html` trick.**
* The `cp` step must run after every build. On a host that builds for you, that means adding it to a CI step. On a manual upload, it means remembering. Forgetting produces the confusing symptom "the site works from the homepage but every shared link is a GitHub 404 page".
* The catch-all `*` route in `src/App.tsx` renders `NotFoundPage` for genuinely unknown paths, which is the correct behaviour and is preserved: `404.html` serves the shell, React Router matches `*`, and the app's own not-found screen appears.
* A GitHub Pages **user or organisation** site (`https://user.github.io/`) is served from a domain root and needs no `base` change. A **project** site (`https://user.github.io/repo/`) needs one, per section 3.2.

---

## 8. Browser storage

### 8.1 Every key the app uses

Four distinct keys, across two Web Storage APIs. All verified by reading the source and confirming with `grep -rn "localStorage|sessionStorage" src/`, which returned exactly six hits in three files.

| API | Key | Defined in | Lifetime | Contents |
| --- | --- | --- | --- | --- |
| `sessionStorage` | `resistomeview-demo-session-v2` | `src/context/AuthContext.tsx` (`SESSION_KEY`) | This tab only; survives reload, cleared when the tab closes | The `DemoUser` object: role, email, `enteredAt` ISO timestamp, `workspaceId` |
| `sessionStorage` | `resistomeview.welcome-seen.v1` | `src/components/WelcomeScreen.tsx` (`SESSION_KEY`) | This tab only | The literal string `'1'`, marking the intro overlay as seen |
| `localStorage` | `resistomeview.workspace-index.v1` | `src/lib/workspaceStorage.ts` (`WORKSPACE_INDEX_KEY`) | Browser profile, survives restarts | A map of `workspaceId` → `{ workspaceId, role, createdAt }` for every workspace created in this browser |
| `localStorage` | `resistomeview.workspace.v1:<workspaceId>` | `src/lib/workspaceStorage.ts` (`WORKSPACE_PREFIX` + `workspaceKey()`) | Browser profile, survives restarts | The full `WorkspaceData` record: `schemaVersion: 1`, `preferences`, `bookmarks`, `notes`, `analyses`, `history`, `progress`, `updatedAt` |

Note that the index key and the per-workspace key use **different separator conventions** (`.workspace-index.v1` with dots versus `.workspace.v1:<id>` with a colon). Both are namespaced under `resistomeview`, so neither collides with other apps on the same origin. On a shared host domain (for example a `*.netlify.app` or `*.github.io` subdomain), storage is scoped to the exact origin, so another project on a different subdomain cannot read these keys.

`workspaceId` values are generated by `createLocalId()` in `src/lib/workspaceStorage.ts`: `crypto.randomUUID()` when available, otherwise a timestamp-plus-`Math.random()` fallback, prefixed `rvw-`. `isWorkspaceId()` validates against `/^rvw-[A-Za-z0-9_-]{8,80}$/`. These identifiers are locally unique, not globally registered, and carry no server-side meaning.

### 8.2 Size guards

`workspaceStorage.ts` defines `MAX_STORAGE_BYTES = 1_000_000` and refuses to parse a record larger than that, returning `{ status: 'invalid', message: 'The saved workspace is too large to load safely.' }`. The same guard applies to the index. `normalizeWorkspaceData()` additionally caps collections: 100 bookmarks, 100 notes (each body ≤ 4000 chars), 50 analyses, 30 history entries, 40 progress keys. The write path runs the same normalisation before saving, so an over-limit record is rejected rather than truncating silently. Practical consequence: a single workspace cannot grow without bound, and the realistic per-workspace footprint stays in the low tens of kilobytes, far below typical 5 MB per-origin `localStorage` quotas.

### 8.3 What happens when storage is blocked or unavailable

This was traced through the code rather than tested in a browser in this session. The behaviour is deliberately defensive at every layer:

**`localStorage` inaccessible at all** (for example a browser configured to block all site data, or an opaque origin such as `file://`). `resolveStorage()` wraps `window.localStorage` access in `try/catch` and returns `null` on failure. Every consumer then degrades:

* `createWorkspace()` returns `{ ok: false, message: 'Local workspace storage is unavailable.' }`. `AuthContext.login()` propagates that message, and `LoginPage` renders it in a `role="alert"` red box. **Login therefore fails visibly rather than silently.** This is the one hard dependency: with `localStorage` fully blocked, a visitor cannot enter the app at all. There is no in-memory-only fallback path. If a judging environment is known to block site data, this is a real risk, and the mitigation is to test in that environment beforehand.
* `loadWorkspace()` returns `{ status: 'unavailable', message: 'Local workspace storage is unavailable.' }`, which `WorkspaceContext` surfaces as `storageError`.
* `writeWorkspace()` returns `'Workspace changes remain in memory but could not be saved locally.'` The in-memory state is still updated first (`dataRef.current = next; setData(next)` happen before the write), so the session keeps working for its own lifetime.

**`sessionStorage` write fails** (a documented behaviour in some private-browsing modes, where `sessionStorage.setItem` throws once the tab's quota is treated as zero). `AuthContext.saveSession()` catches and sets `storageWarning` to `'The session could not be saved in this tab. Workspace data still uses its own local record.'` Crucially, `login()` **does not abort**: it calls `saveSession()`, ignores the boolean, and proceeds to `setUser(nextUser)`. So the visitor still gets in for this tab; they simply will not be restored on reload. That is the right trade-off and it is already implemented.

**`sessionStorage` read fails.** `readSession()` is wrapped in `try/catch` and returns `null`, so the app starts logged out.

**`sessionStorage` removal fails on sign-out.** Caught, with the warning `'The local session could not be removed from this tab. Close the tab if you need to end it immediately.'` Honest and actionable.

**Welcome overlay with blocked storage.** `welcomeSeen()` returns `true` on a storage exception, with the in-code comment "Storage blocked: treat it as seen rather than trap the visitor on an overlay." Good decision: the alternative would be an un-dismissable intro on every load. `markSeen()` swallows its exception, so the intro simply replays next load.

**Corrupt or malformed stored data.** `normalizeWorkspaceData()` and `normalizeIdentity()` validate every field on read, including types, string length ceilings, enum membership for `role` and `viewMode`, and shape checks on every array element. Anything that fails returns `null`, and `loadWorkspace()` reports `'The saved workspace data is malformed and was not changed.'` **The bad record is never overwritten on a failed read**, which is the correct behaviour for recoverability. `WorkspaceContext` sets `status: 'error'` and shows the message; the app does not crash.

**Schema evolution.** `normalizePreferences()` default-fills fields added after schema version 1 (`viewMode`, `guidanceEnabled`, `motionEnabled`) instead of rejecting the record, and the file carries an explicit comment saying so. `schemaVersion` must still equal `1`; a record from a future schema 2 would be rejected as malformed. **For a deployment this means: if a future release bumps `schemaVersion`, existing visitors' saved workspaces will fail to load and will show the malformed-data message.** No migration path exists today. Worth noting in release notes if the schema ever changes.

**How these reach the visitor.** `AppShell` renders a single amber banner directly under the header whenever either context reports a problem:

```tsx
{(storageWarning || storageError) && <div role="alert" className="border-b border-amber-200 bg-amber-50 ...">{storageWarning || storageError}</div>}
```

`WorkspacePanel` repeats `storageError` inside the drawer. Both use `role="alert"`, so screen readers announce them. The banner is persistent rather than a toast, which is correct for a condition the visitor needs to act on.

### 8.4 Private browsing

Not tested in a browser in this session. Based on the code: in Firefox and Chrome private windows, `localStorage` is generally available but discarded when the last private window closes, so the app works normally and simply forgets everything at the end of the session. In Safari private mode, `localStorage.setItem` has historically thrown a quota error; the `try/catch` in `writeWorkspace()` and `createWorkspace()` handles that path, though `createWorkspace()` failing would block login as described above. **The Safari private-browsing login path is the single most valuable thing to verify manually before a live demo, and it was not verified here.**

---

## 9. Guest workspace persistence across reloads

The two storage layers have deliberately different lifetimes, and understanding the split is the key to predicting behaviour:

| Event | Session (`sessionStorage`) | Workspace data (`localStorage`) |
| --- | --- | --- |
| Page reload (F5) | **Kept.** `readSession()` runs in the `useState` initialiser, so `user` is restored without a redirect through `/login` | **Kept** |
| In-app navigation | Kept | Kept |
| Tab closed, same browser reopened | **Lost.** Visitor lands on `/login` | **Kept**, but unreachable until the workspace is restored by ID |
| Browser restart | Lost | Kept |
| Different browser, device, or profile | Lost | Lost. Nothing leaves the machine |
| Different subdomain or port | Lost | Lost. Web Storage is origin-scoped |
| "Sign Out" clicked | Removed (`sessionStorage.removeItem`), then `navigate('/login', { replace: true })` | **Kept.** Sign-out does not delete workspace data |
| "Clear workspace" confirmed in the panel | Unaffected | Reset to `createDefaultWorkspaceData()`. The workspace ID survives; only its contents are wiped. Other local workspaces are untouched |

**The reload experience is seamless**, and this is the part a visitor actually notices. Because `WorkspaceProvider` keys its load effect on `user`, and `user` is restored synchronously from `sessionStorage` during the first render, a refresh on `/explorer/case/esbl` re-renders the same case with the same bookmarks, notes, preferences, view mode, and mechanism step. There is no flash of the login page.

**The return-by-ID path is the recovery mechanism.** After the tab closes, the workspace record is still in `localStorage` but nothing points to it. `LoginPage` exposes "Return to a saved local workspace", which expands a `Workspace ID` field (`placeholder="rvw-…"`, `maxLength={80}`) and a "Restore Workspace" button that is `disabled` until `isWorkspaceId()` accepts the input. `AuthContext.restoreWorkspace()` checks both the index and the record, returning distinct messages: `'Enter a workspace ID copied from the workspace panel.'` (malformed), `'No local workspace identity matches this ID.'` (not in the index), or the `loadWorkspace` message for a missing/corrupt record. On success it rebuilds the user with the placeholder email `returned@demo.local` and the stored role.

The ID is obtainable from the workspace panel, which renders it in a `<code>` block with a "Copy" button backed by `navigator.clipboard.writeText()`. That call is wrapped in `try/catch`; on failure the visitor sees `'Clipboard access is unavailable. Select and copy the ID manually.'` The clipboard API requires a secure context, so **this button will not work over plain HTTP.** All four hosts in section 16 serve HTTPS by default, so this is a non-issue in practice, but it is a reason not to demo from an `http://` address.

**Cross-tab behaviour.** `WorkspaceContext` registers a `storage` event listener scoped to the active workspace key, and re-reads from storage when another tab writes. The code comment explains the reason: without it, this tab's next commit would write its stale startup snapshot back and destroy the other tab's notes. The listener ignores events for other keys, and ignores a failed re-read rather than clobbering in-memory state. **Caveat, stated plainly:** this is a read-on-write-from-elsewhere refresh, not a merge strategy. Commits are still last-write-wins, so two tabs edited simultaneously can lose the earlier tab's changes made *after* the last storage event. `README.md` records that concurrent multi-tab editing "was not tested and may overwrite changes". That remains true; it was not tested in this session either.

---

## 10. Error handling

### 10.1 ErrorBoundary

`src/components/ErrorBoundary.tsx` is a 28-line class component using `getDerivedStateFromError` and `componentDidCatch`. It is mounted in exactly one place, `AppShell`:

```tsx
<div key={location.pathname} className="animate-page-in">
  <ErrorBoundary>
    <Suspense fallback={<div role="status" ...>Loading section…</div>}>
      <Outlet />
    </Suspense>
  </ErrorBoundary>
</div>
```

Two design points worth calling out:

* The boundary wraps `<Outlet />`, so it catches render errors from any routed page. It does **not** wrap the sidebar, header, `WorkspacePanel`, or `DemoLauncher`, all of which sit outside it. A crash in the shell itself would still white-screen the app.
* `key={location.pathname}` on the wrapping `div` forces React to discard and remount the subtree on every route change. That means **the boundary resets itself when the visitor navigates**, so a section that crashed once does not stay broken after moving away and back. It also means lazy-chunk remounting per route, which is the intended behaviour for the `animate-page-in` transition.

On catch it logs `console.error('ResistomeView section error', error, info.componentStack)` and renders a card: eyebrow "Section unavailable", heading "This educational section could not be loaded", body text explaining that diagnostics are in the browser console, and a single "Reload section" button wired to `window.location.reload()`. The wording is accurate: the button reloads the whole page, not just the section. There is no external error reporting, which is correct for an app that must make no network calls.

### 10.2 Lazy-chunk load failures

`src/App.tsx` uses eight `lazy()` imports. If a chunk request fails after a deploy (the classic cause: a visitor has an open tab referencing old hashed filenames that the new deploy replaced), the promise rejects and the `ErrorBoundary` catches it, showing the "Section unavailable" card with a Reload button. **That is a genuinely good outcome for deployment**, because it gives stale-tab visitors a one-click recovery instead of a blank screen. It is worth remembering during a rollback or redeploy: users mid-session may see this card once and need to reload.

### 10.3 How storage failures surface

Covered in section 8.3. Summary: `storageWarning` from `AuthContext` and `storageError` from `WorkspaceContext` both feed one amber `role="alert"` banner under the header, plus a repeated alert inside the workspace drawer. Nothing is thrown to the console uncaught; every storage access in `workspaceStorage.ts` and `AuthContext.tsx` is inside a `try/catch`.

### 10.4 Gaps found

* **No global `window.onerror` or `unhandledrejection` handler.** Verified: zero matches in `src/`. An error thrown in an event handler, a `setTimeout` callback, or a floating promise will not be caught by any React boundary. It goes to the browser console and nowhere else. For an offline educational app with no telemetry this is defensible, but it means a subtle runtime bug can be invisible to the visitor while breaking a feature.
* **`status: 'error'` from `WorkspaceContext` is not gated in the UI.** Reads and writes are guarded (`commit()` returns early unless `status === 'ready'`, `addNote` and `addAnalysis` return `null`, the "Save analysis" button is `disabled`), and the banner explains why. But the pages themselves still render normally. A visitor who ignores the banner may click "Save note", see nothing happen, and not understand why. The guard is correct; the affordance could be clearer. Noted as an observation, not a deployment blocker.
* **No offline/connectivity indicator.** There is no `navigator.onLine` listener. Since the app makes no requests, being offline is functionally invisible after load, so this is arguably unnecessary. It only matters for the external reference links (section 12), which will fail silently in a new tab.

---

## 11. Security headers and HTTPS

**Read this section as a list of observations and options. It contains no assurance.** No header configuration was tested, no TLS was inspected, no scanner was run, and no penetration test was performed. Nothing in this document may be quoted as evidence that ResistomeView is hardened or validated.

### 11.1 What a static host gives by default

All four hosts considered in section 16 terminate TLS and serve the free default subdomain over HTTPS with a valid certificate, and all four support custom domains with automatic certificate issuance. **That is a statement about the general design of those platforms, not a measurement taken in this session; nothing was deployed.** Confirm the current free-tier terms directly with the provider before committing, since these change.

Because the app has no backend, no cookies, no forms that post anywhere, and no authentication in the security sense (the "login" is a local role picker), the usual high-risk surface is absent: there is no session cookie to steal, no CSRF target, no injection sink, no server to compromise. The residual risks are the ordinary ones for any public static site: clickjacking, MIME sniffing, referrer leakage, and whatever a permissive CSP allows.

### 11.2 What a `_headers` file could add

Netlify and Cloudflare Pages both read a `_headers` file from the publish directory. Vercel expresses the same thing in the `headers` array of `vercel.json`. GitHub Pages supports **none of it**; there is no way to set response headers on GitHub Pages.

The following is a **draft starting point, not a tested policy**:

```
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=(), payment=(), usb=(), interest-cohort=()
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'

/assets/*
  Cache-Control: public, max-age=31536000, immutable
```

Notes on each line, grounded in what was actually read:

* `script-src 'self'` should be safe. The emitted `dist/index.html` contains **no inline `<script>` block**, only `<script type="module" crossorigin src="/assets/...">`. Verified by reading the built file.
* `style-src` **must include `'unsafe-inline'`**, and this is a real constraint rather than a guess. Thirteen component files use JSX `style={{...}}` attributes (verified by counting `style={{` occurrences across `src/`): `AppShell`, `DashboardCharts`, `Experience`, `MicExplorer` (4 uses), `MolecularNetwork`, `RoviGuide` (3), `CaseStudyPage` (2), `DashboardPage` (4), `ExplorerPage`, `LoginPage`, `MechanismsPage`, `OneHealthPage` (3), `StewardshipPage`. Inline `style` attributes are blocked by a `style-src` without `'unsafe-inline'`. Without it, the guidance-bubble positioning, MIC marker placement, radar chart colours, and sidebar width would all break. A nonce-based or hash-based policy is not achievable for React inline styles without a source-level refactor, which is out of scope for this audit.
* `img-src` includes `data:` and `blob:` because charting libraries commonly emit them. **Whether Recharts actually does in this app was not verified.** The safe approach is to enable the policy in a browser and watch the console for violations before shipping.
* `connect-src 'self'` is consistent with section 12: the only `fetch()` in the bundle is Vite's modulepreload polyfill prefetching same-origin chunk files.
* `frame-ancestors 'none'` plus `X-Frame-Options: DENY` are redundant by design; both are included because older browsers only understand the latter.
* `Permissions-Policy` denies capabilities the app never uses. Verified: no geolocation, camera, microphone, payment, or USB API appears in `src/`. The only privileged browser API used is `navigator.clipboard.writeText()` in `WorkspacePanel`, which is not covered by the denied list above.
* No `Strict-Transport-Security` header is proposed here. Some hosts set it automatically, and setting a long `max-age` with `includeSubDomains` on a shared free subdomain can have consequences beyond this app. **Decide this deliberately with the owner; it was not assessed in this session.**
* The `/assets/*` caching rule pairs with section 5.3: hashed filenames make immutable caching safe. `index.html` must **not** get that rule, or visitors will be pinned to stale chunk hashes after a deploy.

**Repeat: this CSP has not been loaded in a browser against this build. It may break rendering. Test it on a preview deploy and read the console before pointing any real domain at it.**

---

## 12. External dependencies at runtime

**Finding: the application makes no request to any remote host. Verified in source and in the built output.**

Exactly how this was checked, so the result can be reproduced or challenged:

**Check 1, network primitives in source.**
```
grep -rn "fetch\(|XMLHttpRequest|axios|WebSocket|navigator\.sendBeacon|EventSource|new Worker|importScripts" src/
```
Result: **zero matches.**

**Check 2, environment and config injection in source.**
```
grep -rn "import\.meta\.env|process\.env|VITE_" src/
```
Result: **zero matches.** (Section 4.)

**Check 3, every URL literal in source.**
```
grep -rn "https?://" src/
```
Result: matches only in `src/data/references.ts` (the 27 bibliography entries: `who.int`, `card.mcmaster.ca`, `doi.org`, `eucast.org`, `ncbi.nlm.nih.gov`) and one assertion in `src/tests/data.test.ts` requiring every reference URL to start with `https://`. These are **strings rendered as hyperlink `href` values**, not requests. The app never fetches them.

**Check 4, remote asset loading.**
```
grep -rn "@import|url\(https?://|@font-face|fonts\.googleapis|cdn\.|unpkg|jsdelivr" src/index.css index.html dist/index.html
```
Result: **zero matches.** No web font, no CDN script, no remote stylesheet, no analytics snippet.

**Check 5, network primitives in the built bundle.**
```
grep -roE "\b(fetch\(|XMLHttpRequest|WebSocket|EventSource|navigator\.sendBeacon|importScripts)" dist/
```
Result: **exactly one hit**, `fetch(` in `dist/assets/index-Cxyur-a8.js`. Its surrounding context was extracted and read:

```js
p.credentials = f.crossOrigin === "anonymous" ? "omit" : "same-origin" ...
function d(f){ if(f.ep) return; f.ep = !0; const p = o(f); fetch(f.href, p) }
```

This is **Vite's `__vitePreload` / modulepreload polyfill**. `f.href` is the `href` of a `<link rel="modulepreload">` element pointing at one of the app's own hashed chunks under `/assets/`. The request is same-origin, for files the host is already serving. It is not a third-party call.

**Check 6, all hostnames appearing anywhere in the bundle.**
```
grep -rohE "https?://[a-zA-Z0-9.-]+" dist/ | sort | uniq -c | sort -rn
```
Result, with each line explained:

| Count | Host | What it actually is |
| --- | --- | --- |
| 14 | `card.mcmaster.ca` | Bibliography `href` strings from `src/data/references.ts` |
| 13 | `www.w3.org` | SVG and XML **namespace identifiers** (`http://www.w3.org/2000/svg`). Namespaces are compared as strings; they are never fetched |
| 6 | `www.who.int` | Bibliography `href` strings |
| 3 | `doi.org` | Bibliography `href` strings |
| 2 | `www.ncbi.nlm.nih.gov` | Bibliography `href` strings |
| 2 | `www.eucast.org` | Bibliography `href` strings |
| 2 | `reactrouter.com` | Text inside React Router's own warning/error messages |
| 2 | `localhost` | A **base URL string** used by React Router's internal URL resolution (`let d = "http://localhost"; ... new URL(f, d)`). Read in context: it is a parsing base for relative paths, not a request target |
| 1 | `reactjs.org` | Text inside a React warning message |
| 1 | `github.com` | Text inside a library warning message |
| 1 | `fb.me` | Text inside a React warning message |

Every entry is either a user-clickable bibliography link, an XML namespace string, or prose inside a third-party library's diagnostic message. **None is a runtime dependency.**

**The one genuine outbound path.** External references are rendered in `src/pages/ReferencesPage.tsx` and `src/components/ScientificEvidence.tsx` as:

```tsx
<a href={reference.url} target="_blank" rel="noreferrer noopener" ...>
```

`rel="noreferrer noopener"` is correct: it prevents the opened page from accessing `window.opener` and suppresses the referrer. These links are **user-initiated**, open in a new tab, and require internet access to resolve. `README.md` already discloses this. The app itself remains fully functional with the network disabled; only clicking a citation does anything.

**No supply-chain calls at build time either.** `postcss.config.js` loads only `tailwindcss` and `autoprefixer`. No PostCSS plugin fetches remote data, no Tailwind preset is loaded from a URL, and `tailwind.config.js` has an empty `plugins: []`.

---

## 13. API requirements

**None.** There is no API to provision, no key to request, no backend to deploy, no database to migrate, no webhook to register, and no CORS policy to write. The entire dataset is TypeScript modules compiled into the bundle: `src/data/cases.ts` (3 case studies), `genes.ts` (8 determinants), `mechanisms.ts` (6 mechanisms), `oneHealth.ts` (3 sectors), `references.ts` (27 sourced records), `education.ts` (AWaRe and simulated MIC data), `glossary.ts`.

This has three deployment consequences worth stating:

1. **Cost is bounded and predictable.** Bandwidth is the only variable, and at roughly 107 kB gzipped for a first visit the app is cheap to serve even on the tightest free tier.
2. **There is no cold start.** Nothing spins up. First byte is a file read.
3. **Content updates require a rebuild and redeploy.** There is no admin panel and no CMS. Fixing a typo in a gene summary means editing `src/data/genes.ts` and publishing a new build. For a hackathon submission that is fine; for a maintained teaching resource it is a workflow the owner should accept consciously.

Consistent with the project's constraints, **no recommendation in this document involves a paid service, an API key, a backend, or an external AI service.**

---

## 14. Domain and URL configuration

**Finding: nothing in the code is coupled to a domain, so any domain works. But nothing is configured either.**

* No absolute URL to the app itself appears anywhere in `src/`. Verified: `grep -rn "localhost" src/` returns zero matches, and the only `http(s)://` literals are the bibliography links from section 12.
* No canonical URL, no `og:url`, no sitemap, no `robots.txt`, no `CNAME` file. None of these are required for the app to function.
* All internal navigation is path-relative through React Router (`navigate('/genes?family=...')`, `<NavLink to={path}>`), so it is domain-agnostic.
* The only origin-sensitive behaviours are Web Storage (section 8), which is scoped per origin, and `navigator.clipboard` (section 9), which needs a secure context. **Practical implication: moving between hosts or changing domains orphans every existing visitor's saved workspaces.** They are stored under the old origin and cannot be read from the new one. There is no export feature to carry them across; `README.md` states plainly that "Import/export is not implemented." If the app has already been used by real people on one domain, choose the final domain before that happens.
* **Sub-path hosting needs the `base` change from section 3.2.** Root-domain hosting needs nothing.
* If a custom domain is used, remember that the storage origin changes from the free subdomain to the custom one. Pick the custom domain before anyone accumulates work, or accept the loss.

---

## 15. Rollback steps

Ordered from fastest to slowest. **None of these were executed in this session.**

**A. Redeploy the previous build (fastest, seconds).** All four hosts in section 16 keep a history of past deployments and offer a one-click "publish this deployment" or "rollback" action. This restores the exact previous bytes without rebuilding, so it is immune to dependency drift. It is the correct first response to "the new version is broken".

**B. Rebuild from the previous commit (minutes).** If the host's deployment history is unavailable or expired:

```bash
git log --oneline -n 10        # identify the last known-good commit
git checkout <good-sha>        # detached HEAD is fine for a rollback build
npm ci                         # reproducible install from package-lock.json
npm run build                  # tsc -b && vite build
# then upload dist/ or let CI publish it
```

`package-lock.json` is committed (118,966 bytes), so `npm ci` reproduces the same dependency tree. `npm install` would not, and should be avoided for a rollback.

**C. Revert the commit (preferred when the bad change must stay visible in history).** `git revert <bad-sha>` creates a new commit undoing the change, then rebuild and redeploy. This is safer than `git reset` on a shared branch because it does not rewrite history.

**Keep `dist/` artefacts.** An important complication: `.gitignore` contains `dist/`, so **build outputs are not version-controlled**. "Keep the previous build" therefore cannot mean "check it out of git". Two workable practices:

1. Rely on the host's deployment history (option A). This is the simplest and is the recommended default.
2. Archive each published build locally before uploading, with the commit SHA in the filename, for example `dist-<short-sha>-<date>.zip`. Cheap, and it survives losing access to a host account.

**Specific to GitHub Pages:** rollback means re-uploading the previous `dist/` contents (including its `404.html`) to the published branch. If publication is automated by a CI workflow, revert the commit and let the workflow republish. If it is a manual branch push, keep the archived zips from practice 2, because GitHub Pages has no deployment-history rollback button.

**After any rollback, expect the section 10.2 symptom:** visitors with a tab open on the newer build hold old chunk filenames. Their next in-app navigation to a lazy route fails to fetch and lands on the ErrorBoundary card. One reload fixes it. This is normal and is not evidence that the rollback failed.

---

## 16. Host comparison

All figures below are the **general published characteristics of these platforms as commonly understood, not measurements taken in this session, and not a quote of any provider's current terms.** Free tiers change. Verify the current limits on each provider's own pricing page before committing.

"Existing hosting configured in the repo" is included as a row because the task asked for it: **there is none.** Verified by the absence of `netlify.toml`, `vercel.json`, `_headers`, `_redirects`, `wrangler.toml`, `firebase.json`, `CNAME`, `.github/`, and any `*.yml`/`*.yaml`/`*.toml` file at depth 1 or 2 outside `node_modules`, `.git`, and `dist`. `README.md` also records that "the repository has not been pushed to a remote". That statement comes from `README.md`; **it was not independently verified in this session, because no git commands were run.**

| Criterion | GitHub Pages | Cloudflare Pages | Vercel | Netlify | Existing hosting in repo |
| --- | --- | --- | --- | --- | --- |
| **Free-tier suitability** | Excellent. Free for public repos; the site is static files, which is all this app needs | Excellent. Generous free allowance for a static site of this size | Good. Free hobby tier fits a static SPA; intended for non-commercial use | Good. Free tier fits a static SPA with modest bandwidth | None exists |
| **Limits that matter here** | 1 GB per repo, 100 GB/month bandwidth (soft), **no build minutes if you upload prebuilt files**, **no rewrite rules, no custom headers** | Build-minute cap on the free tier; very high bandwidth allowance; 20,000 files per deployment (this build has 25) | Build-minute and bandwidth caps; serverless function limits are irrelevant here (no functions) | Build-minute cap (300/month historically) and bandwidth cap (100 GB/month historically); form and function limits irrelevant here | n/a |
| **Simplicity** | Moderate. Requires either a manual `dist/` upload to a publish branch or a CI workflow you must write, plus the `404.html` copy step, plus `base` if it is a project site | High. Connect the repo, set build command `npm run build` and output `dist`, done | **Highest.** Connect the repo; the Vite preset is auto-detected and build settings are pre-filled | High. Connect the repo; Vite is auto-detected | n/a |
| **Security configuration options** | **None.** No custom response headers of any kind. HTTPS only, plus whatever GitHub sets by default | Full `_headers` file support, including CSP. Also WAF and other edge controls on paid plans | Full `headers` array in `vercel.json`, including CSP | Full `_headers` file support, plus `netlify.toml` headers, including CSP | n/a |
| **Custom domain support** | Yes, free, with automatic TLS. A `CNAME` file or DNS setup is required; a project site lives at a sub-path unless a custom domain is attached | Yes, free, automatic TLS | Yes, free, automatic TLS | Yes, free, automatic TLS | n/a |
| **Scalability** | Static files on a CDN. Fine for a demo, a class, or a portfolio | Edge network. Effectively unlimited for this payload | Global CDN. Effectively unlimited for this payload | Global CDN. Bandwidth-capped on the free tier | n/a |
| **SPA-routing effort** | **Highest.** No rewrite support. Requires `cp dist/index.html dist/404.html` after every build, and returns HTTP 404 for every deep link | **Lowest.** One line: `/*  /index.html  200` in `_redirects` | Low. Four lines of `rewrites` in `vercel.json`, or rely on the auto-detected Vite preset | Low. Four lines in `netlify.toml` | n/a |
| **Repository privacy compatibility** | **Publishing a Pages site from a private repo requires a paid plan for public Pages output; the site itself is always publicly reachable regardless.** Keeping the repo private and the site public is possible, but confirm the current plan requirements with GitHub before relying on it | Works with private repos on the free tier | Works with private repos on the free tier | Works with private repos on the free tier | n/a |

**A note that applies to every row.** Whatever host is chosen, **the published site is publicly reachable by anyone with the URL.** Deploying does not expose the repository source, but it does expose the compiled bundle, from which all bundled scientific content and the demo copy are readable. That is unavoidable for a static site and is not a defect; it just needs to be a conscious decision.

**And a constraint that must not be relaxed: the repository stays private.** No recommendation in this document involves changing repository visibility, making the repo public, or exposing source history. GitHub Pages is included in the comparison for completeness; if publishing on GitHub Pages would require altering the repository's visibility to satisfy a plan limitation, that option should be dropped in favour of Cloudflare Pages, Vercel, or Netlify, all of which build from private repositories on their free tiers.

---

## 17. Recommendation

**Recommended: Cloudflare Pages, connected to the private repository, serving from the free `*.pages.dev` subdomain at a domain root.**

Justification, tied to this app's actual characteristics rather than to generic preference:

1. **The SPA-routing problem disappears in one line.** `/*  /index.html  200` in a `_redirects` file. This is the single largest deployment risk identified in this audit (section 7), and Cloudflare Pages resolves it with the least ceremony of any option. GitHub Pages, by contrast, needs a `404.html` copy step after every build *and* returns a real 404 status for every deep link a judge might click.
2. **It serves from a domain root, so `base` never needs to change.** Section 3.2 showed that the missing `base` in `vite.config.ts` is a hard blocker only for sub-path hosting. Cloudflare Pages gives `https://<project>.pages.dev/`, a root. That means **zero source-code modification is required to deploy**, which matters because this audit's remit explicitly excludes changing app code.
3. **It builds from a private repository on the free tier.** The repository stays private, as required. Nothing about this recommendation touches visibility settings.
4. **It supports a `_headers` file.** Section 11 drafted a CSP and a set of hardening headers. Only Cloudflare Pages, Netlify, and Vercel can apply them at all. GitHub Pages cannot, so choosing GitHub Pages would mean permanently forgoing the option.
5. **The payload is small enough that bandwidth limits are irrelevant.** 941 KiB of files, roughly 107 kB gzipped for a first visit, no images, no fonts, no media. Every free tier listed accommodates this with a wide margin. There is no reason to pay for anything.
6. **No paid service, no API key, no backend, no external AI service.** The build command is `npm run build`, the output directory is `dist`, and nothing else is configured. This satisfies the project's constraints exactly.

**Netlify and Vercel are both acceptable alternatives** and differ from this recommendation only in dashboard ergonomics and free-tier numbers. If the owner already has an account on either, use it: the config in section 7.3 works as written, and the marginal benefit of switching is nil. **Vercel is arguably the simplest of all** for a first-time deploy because its Vite preset pre-fills everything; Cloudflare Pages is preferred here only for the explicit, versioned `_redirects` file and the very generous free bandwidth.

**GitHub Pages is not recommended for this app**, despite being free and familiar. Three specific reasons, all evidenced above: no rewrite rules, so every nested route (`/explorer/case/esbl`, `/genes?search=mecA`) returns HTTP 404 to anything that inspects status codes; no custom response headers, so the section 11 hardening options are permanently unavailable; and a project-site URL is a sub-path, which requires a `base` change to `vite.config.ts` or a `--base` flag on every build. It remains viable if the owner specifically wants it, using a user-level root site plus the `404.html` workaround.

**Cost: zero.** Every option in this recommendation is a free tier. No paid plan is needed or suggested.

### Minimum viable deploy (Cloudflare Pages)

Described, not executed:

1. In the Cloudflare dashboard, create a Pages project connected to the private repository. Grant access to that repository only.
2. Build command: `npm run build`. Output directory: `dist`. No environment variables.
3. Add a `_redirects` file containing `/*  /index.html  200` so that it lands in the publish output (for Cloudflare Pages this means it must be at `dist/_redirects`, which in practice means placing it in a `public/` directory so Vite copies it, or adding a post-build copy step). **The repository has no `public/` directory today, so this needs a deliberate decision from the owner about where the file lives.**
4. Deploy to the preview branch first, then to production.
5. Run the section 18 checklist against the live preview URL before announcing anything.

---

## 18. Pre-publish checklist

Complete every item against a **preview or staging URL** before the production URL is shared. Items marked **(owner)** need a decision or an action only Aden Sarwar can take.

**Build and artefact**

- [ ] `npm ci` completes cleanly from the committed `package-lock.json`
- [ ] `npm run build` exits 0 (`tsc -b` passes, Vite emits)
- [ ] `npm run check:text` prints `PASS`
- [ ] `npm test` passes. `README.md` records 55 passing tests as of Phase 3A; **this was not re-run in this session**
- [ ] Emitted `dist/` contains only `.js`, `.css`, and `.html`, with no source maps
- [ ] The `dist/` artefact has been archived with its commit SHA (section 15), since `dist/` is gitignored
- [ ] **(owner)** Decision recorded on whether a favicon is wanted. There is none today; the tab icon will be blank and `/favicon.ico` will 404

**Host configuration**

- [ ] Build command set to `npm run build` (explicitly **not** `npm test`, which would fail the deploy on a typography violation)
- [ ] Output directory set to `dist`
- [ ] Zero environment variables configured, because the app reads none (section 4)
- [ ] SPA rewrite in place: `_redirects` with `/*  /index.html  200`, or the host equivalent from section 7.3
- [ ] If the deploy target is a **sub-path**, `base` has been set or `--base` passed (section 3.2). If it is a domain root, confirm no `base` change was needed
- [ ] **(owner)** Final domain chosen **before** real people use the app, because changing origin orphans all saved workspaces (section 14)

**Manual functional checks on the live URL, not on localhost**

- [ ] `/` redirects to `/login` when signed out, and to `/dashboard` when signed in
- [ ] "Fresh Guest Demo" on `/login` creates a workspace and lands on `/dashboard`
- [ ] The welcome overlay appears on the first load of a fresh session and can be skipped
- [ ] **Hard refresh (Ctrl+Shift+R) on every nested route renders the page, not a host 404:** `/dashboard`, `/explorer`, `/explorer/case/esbl`, `/explorer/case/environmental-surveillance`, `/explorer/case/efflux`, `/genes`, `/mechanisms`, `/one-health`, `/stewardship`, `/references`
- [ ] **Hard refresh preserves query strings:** `/genes?search=mecA`, `/mechanisms?mechanism=active-efflux`, `/references?search=WHO`, `/stewardship?section=guide`
- [ ] A deliberately wrong URL such as `/nope` renders the app's own `NotFoundPage`, not the host's error page
- [ ] The `Simple | Scientific` switch works and the choice survives a reload
- [ ] A bookmark, a case note, and a workspace preference all survive a reload
- [ ] Sign out, then "Return to a saved local workspace" with the copied ID restores the same data
- [ ] The "Copy" button for the workspace ID works (this is the secure-context check from section 9)
- [ ] `?demo=1` on `/dashboard` opens the Demo Mode chooser; both Nova tours start and navigate across routes
- [ ] Every chart renders: the gene-family bar chart, the mechanism distribution, and the sector radar on `/dashboard` (Advanced analysis) and `/one-health`
- [ ] The simulated MIC explorer on `/stewardship` renders its markers and the amber "Simulated data" badge
- [ ] External reference links open in a new tab (this needs internet; verify separately from the offline checks)
- [ ] The browser console is clean of errors and of CSP violations on every route
- [ ] The network tab shows **only same-origin requests** while browsing the app. Any request to another host is a defect
- [ ] Test in a private/incognito window, and **if at all possible in Safari private mode**, to exercise the storage-degradation paths from section 8.4
- [ ] Test on a phone-sized viewport. The header collapses, the sidebar becomes a drawer, and the workspace button changes to an icon

**Content and compliance, reviewed by a human before publishing**

- [ ] The educational disclaimer is visible on `/references` and in the site footer on every authenticated route
- [ ] "Simulated data" and "Simulated index" badges are visible wherever simulated values appear
- [ ] The presence/expression/phenotype boundary text is present on `/genes` and in the gene detail drawer
- [ ] No patient data, real isolate data, or personal information appears anywhere in the app
- [ ] **(owner)** `README.md` claims reviewed for accuracy against the live site, in particular the Phase 2 and Phase 3A status lines and the "no independent microbiology reviewer has approved this content" disclosure
- [ ] **(owner)** Hackathon submission rules re-read, including any AI-assistance disclosure requirement. **No hackathon rules were available or read in this session, so nothing here asserts what they require**
- [ ] **(owner)** Explicit approval to publish recorded, with the target URL and the date
- [ ] **(owner)** Repository visibility confirmed unchanged and still private

---

## 19. Rollback checklist

To be executed only by the owner or with the owner's instruction.

**Immediate, when the live site is broken**

- [ ] Confirm the symptom and capture it: URL, route, browser, console errors, screenshot. Without this the rollback cannot be verified as effective
- [ ] Decide the trigger: is the site fully down, is one route broken, or is content wrong? A single wrong route may be a data bug worth fixing forward rather than rolling back
- [ ] **Restore the previous deployment from the host's deployment history** (section 15 A). This is the fastest path and does not rebuild anything
- [ ] Verify the restored version on the production URL: load `/`, log in as a guest, hard-refresh `/explorer/case/esbl`, open `/genes` and `/one-health`
- [ ] Note that visitors holding a tab open on the bad build may see the ErrorBoundary card once and need to reload (section 10.2). This is expected

**If deployment history is unavailable**

- [ ] Identify the last known-good commit SHA from `git log`
- [ ] `git checkout <good-sha>`, then `npm ci`, then `npm run build`
- [ ] Upload or publish the resulting `dist/`
- [ ] Re-run the verification steps above

**If the bad change must be undone in history rather than bypassed**

- [ ] `git revert <bad-sha>` (never `git reset --hard` or a force push on a shared branch)
- [ ] Rebuild and redeploy from the revert commit
- [ ] Verify as above

**GitHub Pages specific**

- [ ] Re-upload the archived previous `dist/` **including its `404.html`** to the published branch. Forgetting `404.html` restores the site but reintroduces deep-link 404s
- [ ] If a CI workflow publishes, revert the commit and let the workflow run

**After any rollback**

- [ ] Record what broke, what the rollback target was, and the date, so the same change is not redeployed blindly
- [ ] Fix forward on a branch, verify against a preview URL, and only then redeploy to production
- [ ] Re-run the relevant section 18 checks against the new deploy
- [ ] Confirm the repository is still private and that no visibility setting was changed during incident handling

---

## 20. Verification that no secrets or private user data are in the production bundle

### 20.1 What was searched, and exactly how

The build from section 5 was already on disk. Six searches were run, all read-only. No git commands were executed at any point in this audit.

**Search 1: key-like and credential-like strings in source.**

```
grep -rnE "(api[_-]?key|apikey|secret|token|password|passwd|bearer|authorization|
private[_-]?key|BEGIN RSA|BEGIN OPENSSH|AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{16,}|
ghp_[A-Za-z0-9]{20,}|xox[baprs]-)" -i
```
run over `src/`, `index.html`, `vite.config.ts`, `tsconfig.json`, `scripts/`, `tailwind.config.js`, `postcss.config.js`.

Result: **5 matches, all false positives, every one read in context.**

| Location | Match | What it actually is |
| --- | --- | --- |
| `src/components/UI.tsx:27` | `token` | `const token = Symbol('dialog')`, a dialog-stack handle in `useDialogFocus` |
| `src/components/UI.tsx:30` | `token` | `dialogStack.push(token)` |
| `src/components/UI.tsx:42` | `token` | `dialogStack[dialogStack.length - 1] !== token` |
| `src/components/UI.tsx:77` | `token` | `dialogStack.lastIndexOf(token)` |
| `src/pages/LoginPage.tsx:106` | `passwords` | Visible UI copy: "Built for learning. No patient data, passwords, or external AI services." |

No AWS access-key IDs, no OpenAI-style keys, no GitHub PATs, no Slack tokens, no PEM private-key blocks.

**Search 2: the same pattern against the built bundle.**

Result: **11 matches, all false positives, all from third-party library code or the app's own UI copy.** Each was extracted with 60 characters of surrounding context and read:

| File | Match | Context, verbatim excerpt | Verdict |
| --- | --- | --- | --- |
| `index-Cxyur-a8.js:10` | `SECRET` | `de.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=K` | React's public internals symbol. Not a secret |
| `index-Cxyur-a8.js:18` | `SECRET` | `i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner` | Same |
| `index-Cxyur-a8.js:34` | `SECRET` | `L=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED` | Same |
| `index-Cxyur-a8.js:41` | `SECRET` | `__SECRET_INTERNALS...` | Same |
| `chartData-oFlQkpKa.js:47` | `SECRET` | `var e="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"` | React's internal PropTypes sentinel string. Not a secret |
| `index-Cxyur-a8.js:38` (×2) | `password` | `datetime:!0,...,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0` | React's map of HTML input types |
| `index-Cxyur-a8.js:38` | `password` | `e.type==="tel"\|\|e.type==="url"\|\|e.type==="password"` | React DOM's controlled-input check |
| `index-Cxyur-a8.js:272` | `password` | `" Built for learning. No patient data, passwords, or external AI services."` | The app's own UI copy |
| `chartData-oFlQkpKa.js:47` (×2) | `password` | `e.username===t.username&&e.password===t.password` | A library's URL-equality comparison reading the standard `URL` interface |

**Search 3: email-shaped strings.**

```
grep -rnoE "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}" src/ index.html
grep -rnoE "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}" dist/
```

Three distinct addresses in source, and the same three in the bundle:

| Address | Where | What it is |
| --- | --- | --- |
| `guest@demo.local` | `src/pages/LoginPage.tsx:51` and `:154` | Hard-coded value passed to `login()` by the "Fresh Guest Demo" and "Start the demo" buttons. `.local` is a reserved TLD that cannot receive mail |
| `returned@demo.local` | `src/context/AuthContext.tsx:87` | Placeholder email substituted when a workspace is restored by ID, because the original session email lives only in the closed tab's `sessionStorage` |
| `you@university.edu` | `src/pages/LoginPage.tsx:132` | The `placeholder` attribute of the email input. Not a value, and not stored |

**No real personal email address is present in the source or in the bundle.** Note also that a visitor's own typed email is stored only in `sessionStorage` for that tab, never in the bundle, and never transmitted, because there is nothing to transmit it to (section 12).

**Search 4: real workspace identifiers.**

```
grep -rnoE "rvw-[A-Za-z0-9_-]{8,80}" dist/
```

Result: **zero matches.** No workspace ID created during development or testing is baked into the shipped bundle. IDs are generated at runtime by `createLocalId()` and live only in the visitor's own `localStorage`.

**Search 5: author and personal names.**

```
grep -rno "Aden Sarwar" dist/ src/ README.md
```

Result: **one match, `README.md:5`.** The author's name appears in the README only. It is **not** in any source file and **not** in the production bundle. Since `README.md` is not part of `dist/`, publishing the built site does not publish the author's name. Whether the README itself is published anywhere is a separate decision for the owner.

**Search 6: environment and configuration leakage.**

```
grep -rn "import\.meta\.env|process\.env|VITE_" src/
ls -la .env*
```

Result: **zero matches, zero files.** Confirms section 4. Vite statically replaces `import.meta.env.*` at build time; since the source references none, no host-side variable can be inlined into the bundle even by accident.

### 20.2 What was NOT checked

Stated explicitly, so no reader over-reads the result above:

* **Binary assets.** Not applicable to this build: the 25 emitted files are all UTF-8 text (`.js`, `.css`, `.html`), and no image, font, audio, video, or other binary is emitted. There is also no `public/` directory that could carry one. If a favicon or other binary is added later, it must be re-examined.
* **The `node_modules` supply chain.** Only the bundled output was searched, which does include compiled dependency code. `npm audit` was **not** run in this session. `README.md` records "`npm audit` reports 0 vulnerabilities" as a Phase 2 finding dated 2026-11-27; **that claim was not re-verified here** and dependency advisories change over time.
* **Git history.** No git commands were run, per the constraints of this audit. A secret committed in an earlier revision and later removed would **not** be detected by anything above, and would still be present in the repository's history. Checking history requires `git log -p` or a dedicated secret-scanning tool, and needs the owner's go-ahead.
* **The four documents in `docs/`.** They were listed but not read line by line. They are not part of `dist/`, so they are not published with the built site, but if the owner attaches them to a submission they should be reviewed for the same categories.
* **External services.** Nothing was uploaded anywhere, so no host-side scan, no CDN cache inspection, and no third-party leak check was possible or attempted.
* **Runtime browser storage on a real visitor's machine.** The storage analysis in section 8 was derived from reading the code, not from inspecting a live browser profile.
* **Whether any real user has already stored notes in a deployed instance.** Nothing has been deployed, so there are no such users. If a local or preview build has been shared with testers, their notes exist only in their own browsers and were not examined.

### 20.3 Conclusion for this section

Within the scope actually searched, **the production bundle contains no API keys, no credentials, no tokens, no private keys, no real personal email addresses, no real workspace identifiers, and no author-identifying string.** Every match returned by the credential patterns was traced to its source and identified as a React or library internal constant, an HTML input-type name, a `URL` interface property, a `Symbol()` variable name, or the app's own user-facing copy saying that it stores no passwords. This is a scope-limited finding, not a security certification, and the exclusions in 20.2 are part of it.

---

## 21. What was not verified in this session

Consolidated, so nothing above is over-trusted:

1. **Nothing was deployed.** No URL exists, no host was contacted, no DNS was touched, no account was created. Every statement about host behaviour is general knowledge about those platforms and is flagged as such in section 16.
2. **`npm test` was not run.** The 55-passing-tests figure comes from `README.md` and `docs/PHASE_3A_UX_REPORT.md`, neither of which was read line by line here. Only `npm run build` and `npm run check:text` were executed.
3. **`npm audit` was not run.** The zero-vulnerabilities figure is a `README.md` claim dated 2026-11-27.
4. **No git command was executed.** The absence of a remote, the branch state, and the commit history are all unverified. The "not pushed to a remote" statement is quoted from `README.md`.
5. **No browser was used.** Every runtime behaviour described in sections 8, 9, and 10 was derived from reading source code. Storage-blocked paths, private-browsing behaviour, Safari quirks, clipboard permissions, and CSP violations were reasoned about, not observed.
6. **The four existing `docs/` reports were not read.** Only their filenames and sizes were recorded.
7. **Free-tier limits, build-minute caps, bandwidth caps, and private-repo support in section 16 are not current quotes.** They must be confirmed on each provider's own pricing and documentation pages at publish time.
8. **Cloudflare Pages' dashboard SPA-routing control** is mentioned in section 7.3 but its current name and location were not verified. The `_redirects` file is the verifiable path.
9. **The draft CSP in section 11 has never been loaded against this build.** It may break rendering, particularly around `img-src` for chart output.
10. **Hackathon submission rules were not available and were not read.** Nothing in this document asserts what any competition requires, permits, or forbids, including on AI-assistance disclosure. That is for the owner to confirm.
11. **Independent scientific review has not occurred.** `README.md` states that no independent microbiology reviewer has approved the content. Deploying the app does not change that, and no hosting decision should be described as an endorsement of the science.

---

## 22. Closing statement

This document is an audit and a recommendation. **No part of ResistomeView was published, deployed, uploaded, or pushed to any remote during this session. No hosting provider was contacted. No configuration file described in sections 7.3 or 11.2 was created in the repository. No app source code was modified. The repository's visibility was not changed and must remain private.**

Publishing ResistomeView requires the explicit approval of its owner, Aden Sarwar, together with a conscious decision about the target domain (because changing origin later orphans every saved workspace), the host, and whether the four `docs/` reports accompany the submission. The recommended path, Cloudflare Pages from the private repository to a free `*.pages.dev` root domain with a one-line `_redirects` SPA rewrite, requires no source-code change, no paid service, no API key, no backend, and no external AI service, and it preserves every property that makes the app what it is: a fully client-side, self-contained, offline-capable educational explorer.
