# ResistomeView: Demo Video Storyboard

Prepared: 2026-11-27
Companion document to [`docs/DEMO_VIDEO_SCRIPT.md`](DEMO_VIDEO_SCRIPT.md). Read that script first; this storyboard is its shot-level breakdown.

> **This is a plan only. No video was generated, recorded, edited, or published. No external media service, no cloud video platform, no stock-footage library, and no AI generation service was used or is recommended.** Every shot below describes frames a human would capture from the real ResistomeView interface with local screen-recording software. Every route, control label, badge, and quoted string was read out of the application source.

> **Runtime:** 26 shots totalling 84 seconds, inside the 60 to 90 second target.
> **Capture format:** 1920x1080 landscape, 30 fps, constant frame rate. Vertical 1080x1920 alternative is noted in section 5.
> **Transitions:** plain cuts throughout, with three short cross-fades (about 0.4 seconds) at the marked act breaks and a final fade to black. No other effects.

---

## 1. Shot list

Framing key: **FS** = full screen (the whole browser viewport, sidebar and header included); **FP** = focused panel (reframed or cropped to one region, sidebar and header partially or fully out of shot).

| Shot | Duration | Framing | UI region in focus | On-screen text (caption or lower third) | Narration line | Transition to next shot |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 4s (0:00–0:04) | FS | Welcome overlay on first load: the Nova character animating from `greeting` into its calm `idle` float, the wide-tracked **RESISTOMEVIEW** heading, the line **One Health AMR & Molecular Mechanism Explorer**, and the teal progress bar | `ResistomeView · One Health AMR & Molecular Mechanism Explorer` | "ResistomeView." | Hard cut |
| 2 | 2s (0:04–0:06) | FS | The overlay exits on its own after 3,600 ms and the dashboard fades in beneath it. The **Skip intro** button is visible in the bottom-right for most of shot 1 | (caption holds) | "An offline educational explorer for antimicrobial resistance, molecular mechanisms, and One Health connections." | Hard cut |
| 3 | 3s (0:06–0:09) | FS | `/login`, the dark navy left panel: logo, the **Educational research environment** pill, the headline **Explore resistance. Understand connections.**, and **One Health. Molecular Insight. Responsible Stewardship.** | `An educational teaching environment, not a clinical database` | "Antimicrobial resistance is complex." | Hard cut |
| 4 | 3s (0:09–0:12) | FP | Slow downward pan across the three numbered highlights (**AMR Gene Explorer**, **Molecular Mechanism Visualizer**, **One Health Surveillance**), ending on the panel footer line **Built for learning. No patient data, passwords, or external AI services.** | (caption holds) | "Students need one place to connect genes, mechanisms, and context safely." | Hard cut |
| 5 | 3s (0:12–0:15) | FP | `/login` right form panel: eyebrow **Local demo workspace**, heading **Welcome to ResistomeView**, the **Institutional email** field with placeholder `you@university.edu`, the **Select your role** dropdown, **Enter New Workspace**, and **Fresh Guest Demo** | `Browser-local workspace · no account, no API key, no upload` | "No account and no server." | Hard cut |
| 6 | 2s (0:15–0:17) | FP | The role dropdown open, showing all four real options: *Microbiology Student*, *Researcher*, *One Health Analyst*, *Guest / Evaluator* | (caption holds) | "Choose a learning role," | Hard cut |
| 7 | 3s (0:17–0:20) | FS | Click **Fresh Guest Demo**. Landing on `/dashboard`: heading **What would you like to explore today?** above the four entry cards **Discover Microbes**, **Explore Resistance**, **Understand Molecular Mechanisms**, **Discover One Health** | (caption holds) | "then open a fresh guest workspace stored only in this browser." | **Cross-fade, 0.4s** (act break into the guided tour) |
| 8 | 3s (0:20–0:23) | FP | The dark sidebar's **Nova demo** panel: "Nova leads a guided tour of the real screens, or you can explore on your own." The cursor moves to **Explore Demo** and clicks | `Guided tour · runs offline, in-app · no external assistant, no API calls` | "Nova leads a guided tour of the real screens." | Hard cut |
| 9 | 3s (0:23–0:26) | FP | The Demo Mode dialog: **Guided Tour** ("About 2 to 3 minutes"), **Quick Tour** ("About 45 to 60 seconds"), **Explore Independently**, and the footer paragraph stating it runs entirely in this browser, makes no external requests, and needs no API key. Cursor selects **Quick Tour** | (caption holds) | (no narration; let the dialog be read) | Hard cut |
| 10 | 2s (0:26–0:28) | FS | The tour running: Nova beside a highlight ring around the targeted region, the bubble reading **Nova · step 1 of 7**, and the control row (Previous, Next, Pause, Skip step, Replay, Exit tour). Cursor clicks **Next** once | (caption holds) | "Every step waits for a click, so nothing happens by itself." | Hard cut (Exit tour happens off-camera) |
| 11 | 3s (0:28–0:31) | FS | `/explorer`: the search field, the mechanism and antimicrobial-class filters, and the three case cards marked **CASE 01**, **CASE 02**, **CASE 03** | `Conceptual teaching cases · not patient data` | "Three case studies, starting with ESBL beta-lactam resistance." | Hard cut |
| 12 | 5s (0:31–0:36) | FP | `/explorer/case/esbl`: a slow scroll from the case summary through the explanation panel to the mismatch panel. The **Save case** bookmark button is visible at the top | (caption holds) | "Each one links findings to genes, mechanisms, and interpretation limits." | Hard cut |
| 13 | 3s (0:36–0:39) | FS | `/genes`: the filter bar (search field with placeholder **Search blaCTX-M, efflux, tetracyclines…**, category dropdown, family dropdown) and the results table listing all eight determinants | `Gene presence ≠ expression ≠ phenotype` | "Eight resistance determinants, searchable and filterable." | Hard cut |
| 14 | 3s (0:39–0:42) | FP | The blue evidence panel: **"Three different kinds of finding"**, explaining presence, expression, and phenotype, and that one does not automatically prove the next | (caption holds) | "Detecting a gene shows potential." | Hard cut |
| 15 | 3s (0:42–0:45) | FP | The gene detail drawer, held on the **"Presence ≠ expression ≠ phenotype"** block with its three definitions, and the closing line about interpretation by qualified professionals using validated phenotypic methods | (caption holds) | "It does not by itself prove a resistant phenotype." | Hard cut |
| 16 | 4s (0:45–0:49) | FS | `/mechanisms`: the list of all six mechanisms on the left, the animated diagram on the right. Cursor selects **active efflux** and the diagram changes; the URL becomes `/mechanisms?mechanism=active-efflux` | `Animated teaching diagrams · animation can be paused from the header control` | "Six molecular mechanisms drawn as interactive diagrams." | Hard cut |
| 17 | 4s (0:49–0:53) | FP | The **STEP 01 / STEP 02 / STEP 03** strip, with the cursor clicking **STEP 02**; the **Selected step · 02** explanation panel updates beneath, and the example marker list is visible | (caption holds) | "Step through each stage, or select a labelled part to read what it does." | **Cross-fade, 0.4s** (act break into the scientific layer) |
| 18 | 3s (0:53–0:56) | FP | The header's **Simple / Scientific** switch, held tight. The cursor clicks **Scientific** and the active pill changes to dark navy | `Two reading levels over one shared dataset` | "Every screen has two levels: Simple and Scientific." | Hard cut |
| 19 | 2s (0:56–0:58) | FS | `/dashboard` in Scientific view: the four metric tiles (**8** Reference Gene Entries, **6** Mechanism Categories, **3** One Health Compartments, **3** Educational Case Studies), then a short pan across the gene-family bar chart, the mechanism distribution, and the sector radar carrying its amber **Simulated index** badge | `Simulated index shown wherever a dataset is invented` | "Charts and metadata stay one click away." | Hard cut |
| 20 | 6s (0:58–1:04) | FP | `/stewardship`, the **Illustrative MIC & breakpoint comparison** panel with eyebrow **Interactive teaching example**. The amber **Simulated data** badge is in frame throughout. Cursor selects **Simulated Agent W**; the MIC marker moves to 16 on the log₂ scale from 0.25 to 32, the amber **BP 8** marker is visible, and the **Educational interpretation** panel updates. End the shot on the closing sentence about invented teaching values | `Simulated MIC and illustrative breakpoint · invented for teaching · not EUCAST or CLSI values` | "This MIC comparison is labelled as simulated teaching data, not a laboratory result." | Hard cut |
| 21 | 3s (1:04–1:07) | FS | `/one-health`: the sector map and its controls. Cursor clicks **animal**, then **environment**; the detail panel updates each time with surveillance concepts and **Illustrative examples** badges | `Simulated 0–100 teaching index · not measured AMR prevalence` | "One Health connects human, animal, and environmental surveillance." | Hard cut |
| 22 | 4s (1:07–1:11) | FP | The radar section: heading **Comparative surveillance emphasis** (Scientific) with the amber **Simulated index** badge, the three-sector radar, and the **"Read with methodological care"** panel | (caption holds) | "These comparison scores are simulated indices for teaching, not measured prevalence." | Hard cut |
| 23 | 3s (1:11–1:14) | FS | `/references`: the three summary cards including **"Curated, not exhaustive"**, and the counter line **"27 of 27 sources · review dates and limitations are listed per record · external links open in a new tab"** | `Every claim traceable · verification status shown per source · curated, not exhaustive` | "Twenty-seven sourced references," | Hard cut |
| 24 | 3s (1:14–1:17) | FP | Two reference cards held close enough to read the pattern: organisation, title, year, and the small grey line **Reviewed &lt;date&gt; · metadata reviewed** or **· source excerpt reviewed** | (caption holds) | "each with an organisation, a review date, and an explicit verification status." | **Cross-fade, 0.4s** (act break into the close) |
| 25 | 3s (1:17–1:20) | FS | `/dashboard` scrolled to the very bottom. The footer is centred: **"ResistomeView · Educational use only. Not a diagnostic or clinical decision tool."** and, beside a shield icon, **"Bundled local data · No external API calls"** | `Educational use only. Not a diagnostic or clinical decision tool.` | "ResistomeView teaches. It does not diagnose, report susceptibility, or prescribe." | Hard cut |
| 26 | 4s (1:20–1:24) | FS (end card, not UI) | Static end card on brand navy `#16324F`: **ResistomeView**, **One Health AMR & Molecular Mechanism Explorer**, then "An offline educational explorer. Fully client-side. No account. No API key. No backend. No telemetry.", then "Educational use only. Not a diagnostic or clinical decision tool. Gene presence alone does not establish phenotypic resistance.", then "Built by Aden Sarwar." Add the AI-assistance line here if the submission requires it | (end card text is the on-screen text) | "Built by Aden Sarwar, entirely offline in your browser." | **Fade to black, 0.5s** |

**Total: 84 seconds across 26 shots.**

---

## 2. Framing and composition notes

* **Shots marked FS keep the dark sidebar and the header in frame.** This is deliberate. The sidebar shows the real navigation labels in the current view mode, and the header shows the **Simple / Scientific** switch, the motion toggle, and the **Guide me** button. Keeping them visible proves the app is one coherent product rather than a series of unrelated screenshots.
* **Shots marked FP are reframed, not zoomed in post.** Move the browser window or scroll so the region fills the frame at capture time. Digital zoom on a 1080p capture softens the 9 px type used by the MIC scale ticks and the reference verification line.
* **The header pill reading `Workspace · <six characters>`** appears at viewport widths of 1280 CSS px and above, so it will be visible in every FS shot at 1920x1080. Use a fresh throwaway workspace so those six characters are meaningless. See section 6.
* **Never place a caption over a disclaimer badge.** Captions go in the lower third. The **Simulated data** badge sits at the top-right of the MIC panel and the **Simulated index** badge sits at the top-right of the radar section, so those two are safe. Verify per shot anyway.
* **The Nova guidance bubble is 330 px wide** and repositions itself around the highlighted element. In shots 8 to 10 make sure it is not covering the region it is describing. If it is, pause the tour, scroll slightly, and resume; the placement recalculates from the element's measured rectangle.
* **Park the cursor** in an empty area of a card during narration-only holds, never on top of a badge, a link, or a disclaimer.

---

## 3. B-roll and insert shots

Record these separately, in the free-exploration pass, as short 2 to 4 second inserts. They are optional; use them to cover a narration edit point or to fill a beat if the main cut runs short. None of them is required for the 84-second version.

| Insert | Length | What it shows | Why it earns its place |
| --- | --- | --- | --- |
| **B1: the Simple / Scientific switch** | 3s | Tight on the header control. Click **Scientific**, hold, click **Simple**, hold | The app's central design idea: one dataset, two reading levels, and the choice remembered per workspace |
| **B2: the "Simulated index" badge** | 2s | Extreme close-up on the amber badge beside the One Health radar heading | The single clearest proof that invented data is labelled as invented |
| **B3: the "Simulated data" badge on the MIC panel** | 2s | Close-up on the amber badge beside **Illustrative MIC & breakpoint comparison** | Same purpose, different dataset |
| **B4: reference verification status** | 3s | Slow pan down three reference cards, holding on the grey **Reviewed &lt;date&gt; · &lt;status&gt;** line | Shows that provenance is per-record, not a single global claim |
| **B5: the "Advanced analysis" disclosure** | 3s | On `/dashboard` in Simple view, click **Advanced analysis** so the metric tiles and charts unfold | Demonstrates that technical depth is reachable from the simple layer rather than hidden |
| **B6: the motion toggle** | 2s | Header wave icon clicked off; a mechanism diagram goes still | Accessibility and user control. Also pairs with the OS reduce-motion preference |
| **B7: gene library filtering** | 3s | Type `mecA` in the gene search, watch the table narrow and the URL gain `?search=mecA`, then clear it with the X button | Shows URL-driven state, which is why deep links and refreshes matter |
| **B8: the case notes field** | 3s | The textarea on `/explorer/case/esbl`, with its placeholder "Capture an observation, uncertainty, or follow-up question. Do not enter patient identifiers." **Leave it empty, or type only the words "Demo recording note"** | The placeholder itself is a privacy control. Do not film real notes |
| **B9: the Guide me button and the Rovi bubble** | 3s | Header **Guide me** button, then Rovi's bubble with its step counter on the current route | Distinguishes Rovi (the per-page helper) from Nova (the demo presenter) |
| **B10: the site footer disclaimer** | 2s | Tight on the two footer lines | The closing claim, shown as the app itself states it |
| **B11: the login safety panel** | 2s | The **"A safe, educational environment"** card, which says workspaces are separated by local identifiers and are not secure accounts | Pre-empts any impression that the "login" is real authentication |
| **B12: the mechanism marker list** | 2s | The example markers under a mechanism diagram, one of which is clickable through to its gene record | Shows the cross-linking between the mechanism and gene libraries |

**B-roll discipline:** keep inserts at 2 to 4 seconds, cut them on a settled frame, and never let an insert displace a shot that carries a disclaimer. If runtime is tight, drop inserts before dropping shots 15, 20, 22, or 25.

---

## 4. Transition map

Only four non-cut transitions in the whole video:

| Where | Type | Length | Why |
| --- | --- | --- | --- |
| Shot 7 to shot 8 | Cross-fade | 0.4s | Act break: from free navigation into the Nova-led tour |
| Shot 17 to shot 18 | Cross-fade | 0.4s | Act break: from the content layers into the scientific layer |
| Shot 24 to shot 25 | Cross-fade | 0.4s | Act break: from evidence into the close |
| Shot 26 out | Fade to black | 0.5s | Standard end |

Everything else is a hard cut on a settled frame. No zoom punches, whip pans, slides, flips, glitch effects, light leaks, speed ramps, or animated lower thirds. See section 6 of the script for the full list of prohibited effects.

---

## 5. Vertical (1080x1920) variant

If a 9:16 cut is required, the shot list changes in these specific ways. This is not a reframe of the landscape cut; the layout is genuinely different below the `lg` breakpoint (1024 CSS px).

* **The sidebar disappears** and becomes a slide-in drawer opened by the hamburger button in the header. Every navigation action in shots 8, 11, 13, 16, 21, and 23 needs an extra beat: tap the hamburger, tap the item, the drawer closes. Add about 1.5 seconds to each, which pushes the total to roughly 93 seconds. Trim per section 11 of the script to get back under 90.
* **The header `xl`-gated elements vanish**, including the `Workspace · <id>` pill and the role chip. This is convenient for the privacy rule in section 6.
* **Convert most FS shots to FP.** Full-screen vertical framing wastes most of the frame on empty content column. Shots 1, 7, 10, 11, 13, 16, 19, 21, 23, and 25 should all become focused panels.
* **The Nova guidance bubble** is still 330 px wide, which is about 30 percent of a 1080 px vertical frame, and it can cover a large fraction of the viewport height. Watch shots 8 to 10 carefully and pause the tour to reframe if it obscures its own target.
* **Charts need reframing.** The sector radar, the mechanism distribution, and the MIC log₂ scale are wide compositions. In vertical, shoot them as tight focused panels and accept that the axis labels will be small. Consider dropping shot 19 entirely in the vertical cut.
* **Captions move to the upper third** in vertical, because thumbs and platform UI cover the bottom.

---

## 6. Do not film

Hard exclusions. If any of these appears in a take, discard the take.

1. **A real workspace ID.** Not the full `rvw-...` identifier, and not a partial one from a workspace the owner actually uses. The full ID appears only in the workspace panel drawer, so **do not open the workspace panel drawer at all during recording.** The header pill shows the last six characters; neutralise this by creating one fresh throwaway guest workspace for the whole recording.
2. **The "Return to a saved local workspace" panel on `/login`.** Do not expand it. It exposes the Workspace ID input field and invites a real ID into frame.
3. **The workspace panel drawer** opened by the folder-icon button in the header. Besides the full ID, it lists saved records, custom research analyses, case notes, and recent local history.
4. **Real notes, real analyses, or real bookmarks.** If a shot needs the notes field, use the placeholder text as-is or type something obviously synthetic such as "Demo recording note".
5. **A real email address** typed into the Institutional email field. Use the **Fresh Guest Demo** button, which types nothing, or an obviously fake value such as `demo@example.com`.
6. **Browser chrome carrying personal information:** the tab strip with personal tabs, the bookmarks bar, the address bar showing a signed-in profile or a personal repository path, extension icons, the download shelf, browser notifications, a password-manager popup, or a synced-account avatar.
7. **The operating system around the browser:** notification banners, the system tray, a desktop with personal files, a second monitor edge, a messaging app, a calendar.
8. **Developer tools**, a terminal showing a home directory or username, a file explorer showing a personal path, or an editor title bar showing a private repository name.
9. **Any hosting dashboard, repository URL, or deployment log.** Nothing has been deployed and the repository is private. Neither fact should be undermined by a frame that shows a dashboard or a URL.
10. **Third-party websites.** Do not click a reference card. The links open WHO, CARD, EUCAST, NCBI, and DOI pages in a new tab, which takes the video off the application and onto someone else's site.
11. **The `?demo=1` query in the address bar is fine to show**, but do not show a URL carrying a real workspace ID or a real email address in a query string. No route in this app puts either in the URL, so this is a precaution rather than a known hazard.
12. **Any storage inspector** (a browser DevTools Application panel, a `localStorage` viewer extension, or a database browser) showing real user notes, real workspace records, or the workspace index.
13. **A freeze-frame or thumbnail of a chart with its "Simulated data" or "Simulated index" badge cropped out.** This applies to the video thumbnail and any poster frame as well as to the footage.

---

## 7. Shot-by-shot compliance checkpoints

A short audit to run against the assembled edit before it leaves the machine. Each line maps to a shot.

- [ ] Shots 1 and 2: the intro is shown as auto-dismissing, with **Skip intro** visible. Nothing claims clinical authority
- [ ] Shots 3 and 4: the caption says "teaching environment, not a clinical database". The footer line about no patient data is readable in at least one of the two
- [ ] Shots 5, 6, and 7: no real email typed. The **A safe, educational environment** panel or its claim appears in shot 5 or in the caption
- [ ] Shots 8, 9, and 10: the Demo Mode footer about no external requests and no API key is legible in shot 9, or its content is in the caption. The tour controls are visible, showing the visitor stays in charge
- [ ] Shots 11 and 12: the caption says "conceptual teaching cases · not patient data". The mismatch panel is on screen in shot 12
- [ ] Shots 13, 14, and 15: **"Presence ≠ expression ≠ phenotype"** is legible in shot 15 and is not cropped, blurred, or sped past
- [ ] Shots 16 and 17: the caption mentions that animation can be paused. No claim that a diagram represents a real phenotype
- [ ] Shots 18 and 19: the amber **Simulated index** badge is visible on the sector radar in shot 19
- [ ] Shot 20: the amber **Simulated data** badge, the **Simulated Agent** naming, the **Illustrative breakpoint** marker, and the closing "invented for teaching... not EUCAST or CLSI breakpoints" sentence are all present across the six seconds. The narration says "simulated"
- [ ] Shots 21 and 22: the **Simulated index** badge and the **"Read with methodological care"** panel are both legible. Nothing calls the index prevalence
- [ ] Shots 23 and 24: the per-record verification status line is readable. **"Curated, not exhaustive"** is on screen. No reference link is clicked
- [ ] Shot 25: the footer disclaimer is centred and readable
- [ ] Shot 26: the end card carries the educational-use disclaimer and the "gene presence alone does not establish phenotypic resistance" line. The AI-assistance disclosure is present if the submission requires it
- [ ] Whole edit: no item from section 6 appears in any frame
- [ ] Whole edit: no caption or lower third covers a disclaimer badge
- [ ] Whole edit: total runtime is between 60 and 90 seconds

---

## 8. Closing statement

This storyboard is a plan. **No video was generated, no footage was captured, no edit was assembled, and nothing was published.** No external media service, no cloud video platform, no stock-footage library, no text-to-speech provider, and no AI generation service was used, contacted, or configured at any point. All 26 shots, 12 inserts, and every quoted UI string in this document describe capabilities that exist in the ResistomeView source code as it stood at the time of the audit on 2026-11-27.
