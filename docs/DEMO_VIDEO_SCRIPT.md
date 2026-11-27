# ResistomeView: Demo Video Recording Script (60 to 90 seconds)

Prepared: 2026-11-27
Author of this plan: derived from a read-only audit of the repository.

> **This is a plan only. No video was recorded, generated, edited, or published. No external media service, no cloud video platform, no stock-footage library, and no AI generation service was used or is recommended.** Everything described below is a set of instructions for a human to carry out later, using screen-recording software already present on their own machine.

> **Compliance summary, restated up front:** the finished video must not claim clinical validity, must not present simulated values as experimental results, must disclose AI assistance if the submission rules require it, and must not show a real workspace ID or any personal data. Section 12 covers this in full.

---

## 1. Total runtime and structure

Eleven steps, target total **84 seconds**, comfortably inside the 60 to 90 second window. A 60-second trim variant is given in section 11.

| Step | Subject | Timecode | Duration |
| --- | --- | --- | --- |
| 1 | Title and brand moment | 0:00–0:06 | 6s |
| 2 | The problem the app addresses | 0:06–0:12 | 6s |
| 3 | Entering the workspace | 0:12–0:20 | 8s |
| 4 | The NOVA-led guided demo | 0:20–0:28 | 8s |
| 5 | An AMR case study | 0:28–0:36 | 8s |
| 6 | Resistance genes and the interpretation boundary | 0:36–0:45 | 9s |
| 7 | Molecular mechanisms | 0:45–0:53 | 8s |
| 8 | Scientific visualisations and the simulated MIC comparison | 0:53–1:04 | 11s |
| 9 | One Health observatory | 1:04–1:11 | 7s |
| 10 | References and evidence provenance | 1:11–1:17 | 6s |
| 11 | Closing message | 1:17–1:24 | 7s |

Every route, control label, badge, and quotation in the steps below was read out of the source code. Nothing here describes a feature that does not exist.

---

## 2. Step-by-step script

### Step 1: Title and brand moment

**Timecode:** 0:00–0:06 (6 seconds)

**Route:** the welcome overlay. It is rendered by `src/components/WelcomeScreen.tsx` over whatever route is mounted, on the first load of a browser session. To replay it later, use the sidebar button **"Replay welcome intro"** inside the **"Nova demo"** panel.

**On-screen action:**
1. Start the recording before loading the page, in a fresh browser profile or after clearing `sessionStorage` for the origin, so the overlay has not yet been marked as seen.
2. Load the app root URL. The overlay appears immediately.
3. Do not click anything. Let it play. It runs for 3,600 ms and then exits on its own (1,200 ms if the OS has "reduce motion" enabled). The whole sequence fits inside the 6 second window with room to spare.
4. Let the last frame hold on the dashboard underneath for the final beat.

**What the overlay actually shows, in order:** the Nova character animating from a `greeting` state into a calm `idle` float at about 1,700 ms; the heading **RESISTOMEVIEW** in wide-tracked uppercase; the line **One Health AMR & Molecular Mechanism Explorer**; the italic line **Curiosity connects the smallest things to the biggest questions.**; a small **RESISTOMEVIEW** wordmark; a teal progress bar; and a **Skip intro** button in the bottom-right corner.

**Narration:**
> ResistomeView. An offline educational explorer for antimicrobial resistance, molecular mechanisms, and One Health connections.

**On-screen caption:** `ResistomeView · One Health AMR & Molecular Mechanism Explorer`

**Must remain visible:** nothing is being claimed yet, so nothing needs a warning. Do **not** crop out the "Skip intro" button; leaving it in frame is honest evidence that the intro is dismissable and never traps a visitor.

---

### Step 2: The problem the app addresses

**Timecode:** 0:06–0:12 (6 seconds)

**Route:** `/login`

**On-screen action:**
1. Sign out if necessary (header **Sign Out** button) so the login screen is showing, or start the recording here in a fresh tab.
2. Hold on the left panel of the split-screen login. It is a dark navy panel carrying the ResistomeView logo, an **"Educational research environment"** pill, the headline **Explore resistance. / Understand connections.**, the line **One Health. Molecular Insight. Responsible Stewardship.**, three numbered highlights (**AMR Gene Explorer**, **Molecular Mechanism Visualizer**, **One Health Surveillance**), and an animated molecular-network SVG.
3. A slow downward pan across the three highlights, or a static hold. No zoom punch.

**Narration:**
> Antimicrobial resistance is complex. Students need one place to connect genes, mechanisms, and context safely.

**On-screen caption:** `An educational teaching environment, not a clinical database`

**Must remain visible:** the footer line of the left panel, **"Built for learning. No patient data, passwords, or external AI services."** If the pan ends before reaching it, add it as a caption instead. Do not let this step imply diagnostic or clinical use.

---

### Step 3: Entering the workspace

**Timecode:** 0:12–0:20 (8 seconds)

**Route:** `/login`, ending on `/dashboard`

**On-screen action:**
1. Show the right-hand form panel: the eyebrow **Local demo workspace**, the heading **Welcome to ResistomeView**, the **Institutional email** field, the **Select your role** dropdown, the **Enter New Workspace** button, and the **Fresh Guest Demo** button below the "or" divider.
2. Click the **Select your role** dropdown and pause briefly on the four real options: *Microbiology Student*, *Researcher*, *One Health Analyst*, *Guest / Evaluator*.
3. Click **Fresh Guest Demo**. This is the cleanest path for a recording: it calls `login('Guest / Evaluator', 'guest@demo.local')` internally, so no typing is needed and no email appears on screen.
4. Land on `/dashboard`. The heading reads **What would you like to explore today?** above four entry-point cards.

**Alternative, if you want to show the email field:** type a clearly fake address such as `demo@example.com` and press **Enter New Workspace**. Do **not** type a real personal or institutional email address. The help text under the field already says "Use any valid demo email. It stays in this browser tab and is never transmitted.", and that should be readable in frame.

**Narration:**
> No account and no server. Choose a learning role, then open a fresh guest workspace stored only in this browser.

**On-screen caption:** `Browser-local workspace · no account, no API key, no upload`

**Must remain visible:** the **"A safe, educational environment"** panel near the bottom of the form, which states that workspaces are separated by local identifiers and are **not** secure accounts. Also the help text under the email field. Do not crop the right panel so tightly that these disappear.

**Privacy note for this step:** do **not** expand **"Return to a saved local workspace"** during the recording. It reveals the Workspace ID input, and if a real ID is pasted in it becomes visible. See section 12.

---

### Step 4: The NOVA-led guided demo

**Timecode:** 0:20–0:28 (8 seconds)

**Route:** `/dashboard`, then wherever the tour navigates

**On-screen action:**
1. In the dark sidebar, find the **"Nova demo"** panel. Its copy reads: "Nova leads a guided tour of the real screens, or you can explore on your own."
2. Click **Explore Demo**. The Demo Mode dialog opens, showing two tour options with their real durations and a third option to explore independently:
   * **Guided Tour** · "About 2 to 3 minutes" · 20 steps
   * **Quick Tour** · "About 45 to 60 seconds" · 7 steps
   * **Explore Independently** · opens the demo environment without starting a tour
3. **Click "Quick Tour".** For a 60 to 90 second video this is the right choice: its seven steps cover the dashboard, a case study, a mechanism diagram, One Health, the MIC explorer, and references, and it navigates across routes on its own. The 20-step Guided Tour is too long to show honestly inside this runtime and should only be used if a longer cut is ever made.
4. Let Nova's bubble appear at the bottom of the screen with its step counter (**Nova · step 1 of 7**), then click **Next** once or twice so the viewer sees the highlight ring move and the tour navigate to another route.
5. Then click **Exit tour** to release control for the free-exploration shots.

**Alternative entry, if you prefer to start from the login screen:** the login page's **"Start the demo"** button navigates to `/dashboard?demo=1`, which opens the same Demo Mode dialog automatically. This is a good single-action opening for step 4 and saves two clicks.

**Narration:**
> Nova leads a guided tour of the real screens. Every step waits for a click, so nothing happens by itself.

**On-screen caption:** `Guided tour · runs offline, in-app · no external assistant, no API calls`

**Must remain visible:** the dialog's footer paragraph, which states that Demo Mode runs entirely in the browser, makes no external requests, needs no API key, and cannot read another workspace, and that simulated values are labelled as such. If the framing cannot hold it, put the "no external requests, no API key" phrase in the caption instead. Also keep the tour control row visible (Previous, Next, Pause, Skip step, Replay, Exit tour), because it proves the visitor stays in control.

---

### Step 5: An AMR case study

**Timecode:** 0:28–0:36 (8 seconds)

**Route:** `/explorer`, then `/explorer/case/esbl`

**On-screen action:**
1. From the sidebar click **Discover microbes** (Simple view label for `/explorer`; in Scientific view it reads **AMR Explorer**).
2. Show the case grid. Three real cases exist: **ESBL** (`esbl`), **environmental surveillance** (`environmental-surveillance`), and **efflux pumps** (`efflux`). Each card carries a `CASE 0n` marker and a small info button for **Quick view**.
3. Click the **Quick view** info button on the ESBL card so the side panel opens with the summary, the scientific explanation, and the One Health relevance, then click **Open full analysis**. Alternatively click the card itself to go straight to the case page.
4. On `/explorer/case/esbl`, scroll slowly through the panels in this order: the case summary, the explanation, and the mismatch panel. Stop before the notes field.

**Narration:**
> Three case studies, starting with ESBL beta-lactam resistance. Each one links findings to genes, mechanisms, and interpretation limits.

**On-screen caption:** `Conceptual teaching cases · not patient data`

**Must remain visible:** the mismatch panel, whose whole purpose is to show where a gene, its expression, and a measured result can disagree. Also the case's stated limitation that this is a conceptual isolate and does not define a clinical ESBL phenotype. Do not cut away before at least one of these is on screen, and do not let the narration imply that these cases are real patient records.

---

### Step 6: Resistance genes and the interpretation boundary

**Timecode:** 0:36–0:45 (9 seconds)

**Route:** `/genes`

**On-screen action:**
1. From the sidebar click **Explore resistance** (Simple) or **Gene Library** (Scientific).
2. Show the filter bar: the search field with the placeholder **Search blaCTX-M, efflux, tetracyclines…**, the **category** dropdown, and the **family** dropdown. The address bar updates as you type, which is worth a beat if the browser chrome is being recorded.
3. Type `mecA` into the search field. The table narrows. Then clear it with the small X button so all eight determinants are visible again: `blaCTX-M`, `blaTEM`, `blaSHV`, `mecA`, `vanA`, `tetA`, `sul1`, `acrB`.
4. Show the blue evidence panel headed **"Three different kinds of finding"** (Simple) or **"Three different kinds of evidence"** (Scientific), which explains that presence asks whether a determinant is detected, expression asks whether it is active, and phenotype asks what the organism does under defined laboratory conditions, and that one does not automatically prove the next.
5. Click **Open** on one gene row to bring up the detail drawer, and hold on its **"Presence ≠ expression ≠ phenotype"** block. Close the drawer.

**Narration:**
> Eight resistance determinants, searchable and filterable. Detecting a gene shows potential. It does not by itself prove a resistant phenotype.

**On-screen caption:** `Gene presence ≠ expression ≠ phenotype`

**Must remain visible:** the **"Presence ≠ expression ≠ phenotype"** heading in the drawer, and the drawer's closing line that gene detection should be interpreted by qualified professionals using organism context and validated phenotypic methods. This is the single most important boundary in the whole application and it must not be cropped, sped past, or blurred. If the framing cannot hold it, stop the narration and let the frame sit.

---

### Step 7: Molecular mechanisms

**Timecode:** 0:45–0:53 (8 seconds)

**Route:** `/mechanisms`

**On-screen action:**
1. From the sidebar click **Molecular mechanisms**.
2. Show the mechanism list. Six real mechanisms exist: **enzymatic inactivation**, **target alteration**, **reduced permeability**, **active efflux**, **pathway bypass**, and **biofilm tolerance**.
3. Click a second mechanism, for example **active efflux**, so the diagram visibly changes. The URL updates to `/mechanisms?mechanism=active-efflux`.
4. Let the animated diagram run for about two seconds, then click **STEP 02** in the three-step strip below it so the explanation panel underneath updates.
5. Optionally show the example marker list under the diagram, where markers that match a gene in the library are clickable.

**Narration:**
> Six molecular mechanisms drawn as interactive diagrams. Step through each stage, or select a labelled part to read what it does.

**On-screen caption:** `Animated teaching diagrams · animation can be paused from the header control`

**Must remain visible:** the note that a diagram isolates one concept so it can be understood clearly, while real phenotypes may involve several processes at once. Also, if the motion toggle in the header (the wave icon) is in frame, that is a useful honesty signal: animation is optional and respects the OS reduce-motion preference.

**Recording tip:** if the diagram animation is distracting at 30 fps, turn animation off with the header motion toggle before recording this step and say so in the caption. Do not speed up or slow down the footage to fake smoothness.

---

### Step 8: Scientific visualisations and the simulated MIC comparison

**Timecode:** 0:53–1:04 (11 seconds, the longest step)

**Route:** `/dashboard` then `/stewardship`

**On-screen action, part A (about 5 seconds), the view switch and charts:**
1. In the header, click the **Scientific** half of the **Simple | Scientific** switch. Hold on the switch itself for a beat; this is the app's signature idea, that one dataset serves two reading levels.
2. Go to **Home** (`/dashboard`). In Scientific view the dashboard now shows the four metric tiles directly: **8** Reference Gene Entries, **6** Mechanism Categories, **3** One Health Compartments, **3** Educational Case Studies, followed by the charts.
3. Pan slowly across the charts: the gene-family bar chart, the mechanism distribution, and the sector radar. In Simple view these same charts live behind the **"Advanced analysis"** disclosure control, which is also worth one click if you prefer to show the disclosure pattern instead.

**On-screen action, part B (about 6 seconds), the MIC explorer:**
4. From the sidebar click **Using medicines wisely** (Simple) or **Stewardship Guide** (Scientific) to reach `/stewardship`.
5. Scroll to the panel headed **Illustrative MIC & breakpoint comparison**, with the eyebrow **Interactive teaching example**.
6. Show the amber **Simulated data** badge in the panel header.
7. Click the second simulated result, **Simulated Agent W** (category **Watch**, MIC 16, illustrative breakpoint 8), so the marker and the interpretation panel both change. The first result, **Simulated Agent A** (category **Access**, MIC 0.5, illustrative breakpoint 2), is selected by default.
8. Hold on the log₂ dilution scale from 0.25 to 32, the teal MIC marker, and the amber **BP** breakpoint marker, then on the **Educational interpretation** panel that updates below.

**Narration:**
> Every screen has two levels: Simple and Scientific. Charts and metadata stay one click away. This MIC comparison is labelled as simulated teaching data, not a laboratory result.

**On-screen caption:** `Simulated MIC and illustrative breakpoint · invented for teaching · not EUCAST or CLSI values`

**Must remain visible, non-negotiable:** the amber **Simulated data** badge, the word **Simulated** in each result name, the **Illustrative breakpoint** label, and the closing sentence under the panel: "The breakpoint and MIC values above are invented for teaching. They are not EUCAST or CLSI breakpoints and must not be used for susceptibility reporting or treatment decisions." Also the **Simulated index** badge if the sector radar is shown on the dashboard. If any of these would be cropped out, reframe the shot rather than trimming the disclaimer.

---

### Step 9: One Health observatory

**Timecode:** 1:04–1:11 (7 seconds)

**Route:** `/one-health`

**On-screen action:**
1. From the sidebar click **One Health** (Simple) or **One Health Observatory** (Scientific).
2. Show the sector map and the three sector controls: **human**, **animal**, **environment**.
3. Click **animal**, then **environment**, so the detail panel visibly updates with that sector's surveillance concepts and its **Illustrative examples** badges.
4. Pan to the radar chart section. In Simple view its heading is **What each sector focuses on**; in Scientific view it is **Comparative surveillance emphasis**.
5. Hold on the amber **Simulated index** badge next to that heading.

**Narration:**
> One Health connects human, animal, and environmental surveillance. These comparison scores are simulated indices for teaching, not measured prevalence.

**On-screen caption:** `Simulated 0–100 teaching index · not measured AMR prevalence`

**Must remain visible:** the amber **Simulated index** badge, the description that these are teaching scores invented for learning rather than measured resistance levels, and the **"Read with methodological care"** panel stating that the values do not represent countries, hospitals, farms, or field samples. Also the **Illustrative links** or **Illustrative connections** label on the transmission map, because those links are explicitly not proof of transmission.

---

### Step 10: References and evidence provenance

**Timecode:** 1:11–1:17 (6 seconds)

**Route:** `/references`

**On-screen action:**
1. From the sidebar click **Sources & about** (Simple) or **References & About** (Scientific).
2. Show the three summary cards at the top, including **"Curated, not exhaustive"**.
3. Pan down to the reference list. The counter line above it reads: **"27 of 27 sources · review dates and limitations are listed per record · external links open in a new tab"**.
4. Hold on two or three individual reference cards so the viewer can read the pattern: organisation, title, year, and the small grey line **"Reviewed <date> · <verification status>"**. Two verification statuses appear in the data: **metadata reviewed** (21 records) and **source excerpt reviewed** (6 records).
5. Do **not** click a reference card. They open external sites in a new tab, which would take the recording off the application and onto a third-party page.

**Narration:**
> Twenty-seven sourced references, each with an organisation, a review date, and an explicit verification status.

**On-screen caption:** `Every claim traceable · verification status shown per source · curated, not exhaustive`

**Must remain visible:** the per-record verification status line, and the **Educational-use disclaimer** panel at the bottom of the page, which states that ResistomeView does not diagnose infections, report clinical susceptibility, prescribe treatment, or replace professional judgement, and that gene presence alone does not establish phenotypic resistance. Also honest to show: the fact that no independent microbiology reviewer has approved the content. If the runtime allows one extra caption, use `Independent scientific review pending`.

---

### Step 11: Closing message

**Timecode:** 1:17–1:24 (7 seconds)

**Route:** `/dashboard`, ending on a full-screen hold

**On-screen action:**
1. Return to **Home**.
2. Scroll to the very bottom of the page so the site footer is centred in frame. It carries two lines: **"ResistomeView · Educational use only. Not a diagnostic or clinical decision tool."** and, beside a shield icon, **"Bundled local data · No external API calls"**.
3. Hold on the footer for two seconds, then cut to a plain end card.
4. End card content, static text on the brand navy `#16324F` or on white:

```
ResistomeView
One Health AMR & Molecular Mechanism Explorer

An offline educational explorer. Fully client-side.
No account. No API key. No backend. No telemetry.

Educational use only. Not a diagnostic or clinical
decision tool. Gene presence alone does not establish
phenotypic resistance.

Built by Aden Sarwar.
```

5. If the submission requires an AI-assistance disclosure, add one more line to the end card, for example `Developed with AI coding assistance. Scientific claims are linked to public sources and qualified with limitations.` See section 12.

**Narration:**
> ResistomeView teaches. It does not diagnose, report susceptibility, or prescribe. Built by Aden Sarwar, entirely offline in your browser.

**On-screen caption:** the end card text above

**Must remain visible:** the footer disclaimer. Do not end on a shot of a chart, a gene table, or the MIC panel, because a final frame is what a viewer remembers and it must carry the educational-use boundary.

---

## 3. Recording dimensions and resolution

**Primary: 1920x1080 (16:9 landscape).** This is the recommended capture format.

Reasons specific to this application, not generic advice:

* The `AppShell` layout is designed around a persistent 264 px sidebar plus a content column with `max-w-[1560px]`. At 1920 wide, the sidebar, the header controls, and the content all sit comfortably side by side without the responsive breakpoints collapsing anything important.
* Several key elements are gated behind the `xl` breakpoint (1280 CSS px): the **"Workspace · <id>"** pill and the role chip in the header. At 1920 both are visible. **The workspace pill shows the last six characters of the local workspace ID**, which is why section 12 requires a throwaway workspace for recording.
* The mechanism diagrams, the One Health map, the sector radar, and the MIC log₂ scale are all wide compositions. They lose legibility below about 1280 px of real width.
* Charts use small type. The MIC scale ticks are 9 px and the reference verification line is 9 px. At 1080p these stay readable in a full-screen recording; at 720p they will not.

Record at the display's native resolution and do not upscale afterwards. If the recording machine has a high-DPI display, set the browser zoom to 100 percent and capture at 1920x1080 so CSS pixels map one-to-one to output pixels.

**Alternative: 1080x1920 (9:16 vertical)** for a mobile-first submission feed.

Honest caveats if you choose vertical:

* The sidebar is hidden below the `lg` breakpoint (1024 CSS px) and becomes a slide-in drawer opened by the hamburger button. In a 1080-wide vertical capture you will be recording the mobile layout, so every navigation action needs an extra tap: open the drawer, choose the item, drawer closes. Budget two or three extra seconds per navigation, or the 84-second cut will overrun.
* The `xl`-gated header pill and role chip will not appear at all, which is actually convenient for the privacy rule in section 12.
* Charts and wide diagrams will be small. Reframe to focused panels (see the storyboard) rather than full-screen, and consider dropping step 8 part A to a single chart.
* The guidance bubble is fixed at 330 px wide and repositions itself from measured element rectangles. In a narrow viewport it can cover a large fraction of the screen. Watch for it obscuring the very element it is describing, and pause the tour while you reframe if needed.

**Do not** record at 4K and downscale unless the machine can hold a steady 30 fps while doing it. Dropped frames in an animated SVG diagram are very visible.

---

## 4. Frame rate

**30 fps.** Record at 30 fps and export at 30 fps.

Why 30 rather than 60 for this app:

* The app's motion is deliberately restrained. There is a motion toggle in the header and the code respects the OS `prefers-reduced-motion` preference. `README.md` states that no continuous idle animation loops are used. There is very little high-speed motion to resolve.
* The animated pieces (mechanism diagrams, the Nova and Rovi SVG characters, page transitions) are smooth CSS and SVG transitions, not physics simulations. 30 fps renders them cleanly.
* 30 fps halves the file size and the encoding time versus 60 fps, which matters when the recording is being captured on the same machine that is running the browser.

Keep the frame rate constant end to end. Do not mix 30 fps screen capture with 60 fps phone footage or stock clips in the same export; frame-rate conversion introduces judder that is very obvious on scrolling text.

If the recording software offers variable frame rate, turn it off. Variable frame rate produces files that edit incorrectly in some tools and can desynchronise narration.

---

## 5. Cursor movement guidance

* **Move slowly and deliberately.** Travel in one smooth motion from the current position to the target, then stop completely before clicking. A cursor that arrives and settles reads as confident; a cursor that drifts reads as unsure.
* **Never circle, wiggle, or shake the cursor.** It is the single most distracting habit in screen recordings and it is especially bad here, because the app's own highlight ring and the guidance bubble already direct the viewer's attention.
* **Pause for about half a second after each click,** before moving again. This gives the lazy-loaded route chunk time to arrive and the page-in animation time to finish, and it makes the edit points obvious when you cut.
* **Do not move the cursor while narration is delivering a key point.** Park it in an empty area of the panel, not on top of a badge or a disclaimer.
* **Scroll with the keyboard (Page Down or arrow keys) rather than the mouse wheel** where possible. Wheel scrolling is jerky at 30 fps; keyboard scrolling is stepped and predictable, and it is far easier to cut around.
* **Never scroll past a warning badge and then scroll back.** Reframe before you scroll so the badge is in shot the first time.
* **Hide the cursor entirely during narration-only holds** if your recorder supports it, particularly on the end card and during step 2.
* Consider a subtle cursor highlight (a soft ring) if the recording tool offers one natively. Do **not** add third-party cursor-effect software that requires an account or a paid licence.

---

## 6. Transition style

* **Plain cuts between steps.** A hard cut on a settled frame is the cleanest and fastest option, and it suits an 84-second runtime where every frame carries information.
* **Short cross-fades (about 12 to 15 frames, roughly 0.4 to 0.5 seconds) are acceptable** at the two natural act breaks: into step 4 (the shift from free navigation to the guided tour) and into step 11 (the shift to the end card).
* **No flashy effects.** Specifically, avoid: zoom punches, whip pans, slide-ins, 3D flips, glitch or RGB-split effects, light leaks, particle overlays, animated lower-thirds with bouncing entrances, and speed ramps. The application already has its own restrained motion language (a page-in animation and a highlight ring); competing with it makes both look worse.
* **No music-driven cutting.** If a music bed is used at all, cut on the narration, not on the beat. See section 10 for the audio constraints.
* **No animated titles over live UI.** Titles should be static text, lower-third style, appearing and disappearing with a simple 6-frame fade or a plain cut.
* **Keep the app's own animations intact.** Do not slow them down or freeze-frame them to make a point. The Nova greeting, the mechanism diagram motion, and the page-in transition are real features and should be shown at real speed.

---

## 7. Recording order

**Recommendation: record in three separate passes, not in script order, and not in one continuous take.**

**Pass A: the welcome screen and the login screen (steps 1 and 2).**
Record these alone, first, in a completely fresh browser session. Reason: the welcome overlay is gated by a `sessionStorage` flag, `resistomeview.welcome-seen.v1`, which is set the moment the overlay finishes. It will not appear again in that tab, and `App.tsx` reads it during the initial `useState`, so a reload in the same tab will not bring it back. To re-record it you must open a new tab or clear session storage. Getting this right takes several attempts, and you do not want those attempts tangled up with the rest of the footage. Use the sidebar **"Replay welcome intro"** button for retakes; it dispatches an in-app event that re-shows the overlay without a reload.

**Pass B: the NOVA-led guided tour (step 4).**
Record this separately, and record more of it than you need. Reason: the tour drives its own navigation. `RoviGuide` measures the target element's bounding rectangle, scrolls it into view with a smooth behaviour when animation is enabled, waits 400 ms, then re-measures before the bubble settles. You cannot predict the exact scroll position or the bubble side, and the bubble placement logic will choose whichever of four positions fits, falling back to whichever covers the least. That means each take looks slightly different. Record two or three full Quick Tour run-throughs and pick the take where the bubble obscures the least, then trim to the two or three steps you actually use.

**Pass C: free exploration (steps 3, and 5 through 11).**
Record these last, after the tour, as one long continuous capture per route with generous handles of two or three seconds at each end. Reason: you control the cursor and the scroll entirely, so you can get clean, deliberate movements, and you can re-shoot any single route without disturbing the others. Recording each route as its own clip also means a mistake on `/genes` does not cost you the `/one-health` footage.

**Why this order matters beyond convenience:**

* The welcome overlay and the tour are both **stateful and non-repeatable in the obvious way.** Everything else is freely repeatable. Separate the fragile shots from the robust ones.
* The tour **changes workspace state**. `recordHistory` in `AppShell` writes every route visit into the workspace history, and the mechanism step you select is saved to workspace preferences. If you record the tour first and the free exploration second, the "Continue where you left off" strip on the dashboard will already be populated, and the mechanism page will open on whichever step the tour left selected. That is realistic and fine, but it should be a deliberate choice, not a surprise in the edit.
* **Create one fresh throwaway guest workspace for the entire recording** and use it for all three passes. Do not record in a workspace that holds real notes, real analyses, or real bookmarks. See section 12.

**Practical pass checklist, run before every take:**

- [ ] Fresh browser profile, or storage cleared for the origin
- [ ] Browser zoom at 100 percent
- [ ] All other tabs closed, all extensions hidden, bookmarks bar hidden, notifications silenced system-wide
- [ ] Simple view selected (default) unless the step needs Scientific
- [ ] Motion toggle set as intended for that step
- [ ] Guidance enabled (the sidebar shows "Rovi can walk you through any screen. Nothing is triggered without your click.")
- [ ] Recording started and confirmed rolling, then a two-second hold before the first action

---

## 8. Environment and browser preparation

Not requested as a numbered section, but necessary for the plan to be executable:

* Run the app locally with `npm run dev` (Vite dev server, `http://localhost:5173`) **or** with `npm run build` followed by `npm run preview`. **`npm run preview` is the better choice for recording**, because it serves the real production bundle, so what is recorded is what a viewer would see on a deployed site. The dev server adds React StrictMode double-invocation and unminified code, neither of which is visible but both of which change timing slightly.
* Do not record against a deployed URL unless the owner has approved publication. Nothing has been deployed, so `localhost` is the correct and only target for now.
* Use a dedicated browser profile with no extensions, no saved passwords, no synced bookmarks, and no personal history. Anything in the browser chrome is a privacy leak risk (section 12).
* Close the developer tools. If you need the console for a check, do it before or after the take.
* Use one browser for the whole video so the rendering is consistent.
* Set the operating system to light mode and to no reduce-motion preference, unless you are deliberately demonstrating the reduce-motion path.

---

## 9. What must never be cropped out

A consolidated list, because the individual steps each carry their own version:

1. The **"Presence ≠ expression ≠ phenotype"** block in the gene detail drawer (step 6).
2. The amber **"Simulated data"** badge on the MIC explorer, and the sentence saying the values are invented for teaching and are not EUCAST or CLSI breakpoints (step 8).
3. The amber **"Simulated index"** badge on the One Health radar and on the dashboard sector radar, plus the "Read with methodological care" panel (steps 8 and 9).
4. The **Illustrative links** or **Illustrative connections** label on the One Health transmission map (step 9).
5. The case **mismatch panel** and the "conceptual isolate, not patient data" limitation (step 5).
6. The per-reference **verification status** line and the **"Curated, not exhaustive"** card (step 10).
7. The **Educational-use disclaimer** panel on `/references` (step 10).
8. The site **footer disclaimer** on every authenticated page, and specifically in the closing shot (step 11).
9. The **"A safe, educational environment"** panel on `/login`, which says workspaces are not secure accounts (step 3).
10. The Demo Mode footer stating no external requests and no API key (step 4).

If a shot cannot hold the relevant disclaimer in frame, the fix is to reframe wider or to add the disclaimer as a caption. The fix is never to cut faster.

---

## 10. Audio guidance

**No external text-to-speech service, no cloud voice API, no AI voice generator, no hosted music library requiring an account or a key, and no media-processing service is required or recommended.** The app itself sets the precedent here: the Nova and Rovi guidance engines have no audio at all, by design, and `README.md` records "No audio, no external assistant service, no API calls."

Two acceptable approaches. Pick one.

**Option A: record narration locally with a microphone (recommended).**

* Use the microphone input already built into the recording machine, or a wired or USB microphone the owner already owns. No purchase is implied or required.
* Record the narration **separately from the screen capture**, reading the eleven narration lines from this document, one clean take per line, with a two-second silence before and after each. Separate recording means a fumbled word costs one line, not one whole take.
* Capture at whatever sample rate the recorder defaults to (44.1 kHz or 48 kHz are both fine) and keep it consistent across all lines.
* Record in a soft, quiet room. Close windows, silence the phone, and turn off any fan or air conditioning during takes.
* Speak at a calm, even pace, roughly two and a half words per second. The narration lines above were written to that budget: a 6-second step carries about 15 words, an 11-second step about 28.
* Lay the lines onto the picture in the editing tool that came with the operating system or the recorder. Free built-in options are sufficient: a basic timeline editor that can place an audio clip under a video clip is all this needs.
* Add room tone or silence under the gaps rather than music, if silence feels abrupt.

**Option B: ship the video silent with burned-in captions.**

* This is a fully legitimate choice and is often better for a submission that will be watched on a phone with the sound off.
* Burn the narration lines from this document into the video as captions. Every line is already written in plain sentences and reads well as text.
* Keep captions to two lines maximum, in the lower third, on a semi-opaque background bar so they stay legible over both the dark sidebar and the white content panels.
* **Never place a caption over a disclaimer badge.** Put captions in the lower third and reframe the shot if a "Simulated data" or "Simulated index" badge would be covered.
* Also burn in the step captions listed in each step above, as brief upper-third titles.
* If captions are burned in, keep the end card text large enough to read on a phone.

**If a music bed is wanted:** use only audio the owner already has the rights to, such as a file they created themselves. Do not source it from a service that needs an account, a subscription, or an API key. Keep it low enough that narration is unambiguous, and duck it fully during any sentence that carries a disclaimer, particularly the step 8 line about simulated data and the step 11 closing.

---

## 11. Trim variant: 84 seconds down to 60

If the submission has a hard 60-second ceiling, cut in this order. These are the least informative beats, and none of the cuts removes a disclaimer.

| Action | Saves |
| --- | --- |
| Shorten step 1 to 4 seconds by cutting the hold after the overlay exits | 2s |
| Shorten step 2 to 4 seconds; a static hold on the login left panel, no pan | 2s |
| Shorten step 4 to 6 seconds; show the dialog and one tour step only | 2s |
| In step 8, drop part A entirely (the view switch and dashboard charts) and keep only the MIC explorer | 5s |
| Shorten step 5 to 6 seconds; go straight to the case page, skip the Quick view panel | 2s |
| Shorten step 9 to 5 seconds; one sector click instead of two | 2s |
| Shorten step 11 to 5 seconds; end card only, no dashboard scroll | 2s |
| Tighten every remaining cut by about 1 second each across steps 3, 6, 7, 10 | 4s |

Total saved: about 21 seconds, landing at roughly 63 seconds. Trim one more second from step 6 or step 7 to reach exactly 60.

**If the trim gets tight, cut footage, never disclaimers.** The "Simulated data" badge, the "Presence ≠ expression ≠ phenotype" block, and the closing educational-use disclaimer are load-bearing and stay.

A **45-second cut is not recommended.** It would require dropping either the gene-presence boundary (step 6) or the simulated-MIC labelling (step 8), and both are the app's core honesty features. If a shorter cut is demanded, ship the 60-second version and accept the overrun rather than removing a boundary statement.

---

## 12. Compliance

Restating and expanding the rules from the top of this document. Every one applies to the finished video, its captions, its end card, its thumbnail, and any description text published alongside it.

### 12.1 No claim of clinical validity

The video must not say, imply, caption, or visually suggest that ResistomeView diagnoses infections, reports clinical susceptibility, guides prescribing, replaces laboratory testing, or substitutes for professional clinical or veterinary judgement.

Language to avoid entirely: "diagnose", "detects resistance in patients", "clinically validated", "clinical-grade", "accurate breakpoints", "treatment recommendation", "replaces the laboratory", "medically approved", "certified".

Language that is accurate and grounded in the app's own copy: "educational", "teaching environment", "scientific literacy", "illustrative", "representative", "conceptual", "for learning".

The app's own footer already carries the line **"Educational use only. Not a diagnostic or clinical decision tool."** Show it. Step 11 ends on it deliberately.

### 12.2 Simulated values must never be presented as experimental results

Three distinct sets of invented numbers appear in the application, and each has its own label:

| What | Where | Its real label |
| --- | --- | --- |
| MIC values and breakpoints (`Simulated Agent A`: MIC 0.5, BP 2; `Simulated Agent W`: MIC 16, BP 8) on a log₂ scale from 0.25 to 32 | `/stewardship`, the MIC explorer | amber **Simulated data** badge; **Illustrative breakpoint** marker; the sentence "The breakpoint and MIC values above are invented for teaching. They are not EUCAST or CLSI breakpoints..." |
| The sector comparison radar, a 0 to 100 index | `/one-health` and the `/dashboard` Advanced analysis charts | amber **Simulated index** badge; "Teaching scores from 0 to 100... invented for learning, not measured resistance levels" |
| Case organisms and isolates | `/explorer/case/:caseId` | stated as conceptual isolates, not patient data |

Rules for the video:

* Never show one of these numbers without its badge in frame or its disclaimer in the caption.
* Never say "MIC of 16" without the word "simulated" in the same sentence or the same caption.
* Never describe the radar as prevalence, incidence, surveillance data, or a measurement of any country, hospital, farm, or sample.
* Never imply the breakpoints are EUCAST, CLSI, or any real standard.
* Do not use a freeze-frame of a chart as a thumbnail or a poster without the badge visible.

### 12.3 AI-assistance disclosure

`README.md` carries an "AI transparency" section which states that development assistance for code, content drafting, and source-metadata checking used AI tools; that scientific claims are linked to public sources and qualified with limitations; that AI-assisted checking is **not** independent validation; and that no citations, breakpoints, reviewer feedback, or test outcomes were fabricated.

**No hackathon submission rules were available or read when this plan was written.** Whether disclosure is mandatory, and in what form, is a question only the owner can answer by reading the actual competition rules. Nothing in this document asserts what any competition requires.

Practical guidance:

* **Disclose anyway.** It costs one line on the end card and it is consistent with the README. A safe formulation: `Developed with AI coding assistance. Scientific claims are linked to public sources and qualified with limitations. AI-assisted checking is not independent scientific validation.`
* Do **not** overstate it either. The video must not claim the app was "written by AI" in a way that obscures the owner's authorship, and must not claim AI verified the science.
* This very video plan was produced by an automated assistant reading the repository. If the submission asks how the video was made, that is part of the honest answer.
* No AI generation service was used to produce the video itself, because no video was produced. If a future version uses AI voiceover, AI music, or AI-generated visuals, that must be disclosed separately and would contradict the offline, no-external-service character of the project. Prefer the local-microphone or silent-with-captions options in section 10.

### 12.4 No real workspace ID and no personal data

**Workspace IDs.** A workspace ID looks like `rvw-` followed by a random UUID. It is not a secret credential and it is not globally registered, but it is a persistent local identifier tied to one browser profile, and it should be treated as private.

Two places it can leak into frame:

1. The header pill, which reads **Workspace · <last six characters>**. It appears at viewport widths of 1280 CSS px and above, so **it will be visible at 1920x1080.**
2. The workspace panel drawer, opened by the folder-icon button in the header, which displays the **complete** ID in a code block with a Copy button.

Mitigations, in order of preference:

* **Create one fresh throwaway guest workspace for the recording** and use it for every pass. Its ID is random, meaningless, and disposable. This makes the six characters in the header pill harmless.
* **Never open the workspace panel drawer during recording.** It is the only place the full ID appears. Step 3 already warns against expanding "Return to a saved local workspace" for the same reason.
* If neither is acceptable, record at a viewport narrower than 1280 CSS px so the header pill is not rendered. Note this also collapses the sidebar into a drawer, changing the whole layout (section 3).
* Do not paste a real workspace ID anywhere on screen, including into the login page's restore field, even briefly.

**Email addresses.** The login form has an **Institutional email** field. Its placeholder, `you@university.edu`, is safe to show. Any value actually typed must be obviously fake, such as `demo@example.com`. Never type a real personal, university, or hospital address. Prefer the **Fresh Guest Demo** button, which types nothing at all and uses the internal placeholder `guest@demo.local`.

**Notes and analyses.** The case page has a notes textarea whose placeholder already reads "Capture an observation, uncertainty, or follow-up question. Do not enter patient identifiers." The workspace panel lists saved notes and custom research analyses. **Do not film either with real content in it.** If step 5 or a B-roll shot needs to show the notes field, type something neutral and obviously synthetic, for example "Teaching note for demo recording."

**History.** The dashboard's **"Continue where you left off"** strip and the workspace panel's **"Recent local history"** list both show previously visited routes. These contain only app paths, not personal data, so they are safe, but they do reveal what the recording session did. Clear the workspace or use a fresh one if that matters.

**Browser chrome.** Hide or crop out: the address bar if it shows a profile name or a signed-in account; the tab strip; bookmarks; extension icons; download shelf; any notification; any system tray; any second monitor edge. Record in full-screen or in a clean window, and use a dedicated browser profile (section 8).

**Machine and account identifiers.** Do not show an OS settings window, a terminal with a home directory path, a file explorer with a username in the path, a cloud-storage client, an editor title bar with a personal repository path, or any host dashboard. The repository is private and must stay private; a host dashboard or a repository URL in frame would undercut that.

**Faces and voices.** No requirement either way, but if the owner appears or speaks, that is a personal decision to make deliberately, and it should be consistent with whatever the submission rules say about attribution.

### 12.5 Third-party content

The app links out to WHO, CARD, EUCAST, NCBI, and DOI records. **Do not click those links during the recording.** Step 10 says so explicitly. Filming a third-party website raises its own permissions questions and takes the video off the application. If a citation needs to be shown, show it as it appears inside ResistomeView, in the reference card, with its verification status.

---

## 13. Pre-recording checklist

- [ ] Owner has approved making a demo video at all
- [ ] `npm run build` succeeds, and `npm run preview` serves the production bundle locally
- [ ] `npm run check:text` prints PASS
- [ ] Submission rules re-read by the owner, including runtime limits, format, resolution, and any AI-disclosure requirement. **Not done in this session**
- [ ] A fresh throwaway guest workspace created; no real notes, analyses, or bookmarks present
- [ ] Dedicated browser profile: no extensions, no saved passwords, no personal bookmarks, no history
- [ ] Notifications silenced system-wide; phone away; chat apps closed
- [ ] Display at native resolution, browser zoom at 100 percent, capture set to 1920x1080 at 30 fps
- [ ] Simple view selected, motion toggle set as intended, guidance enabled
- [ ] Recording order understood: Pass A (welcome and login), Pass B (Nova tour), Pass C (free exploration)
- [ ] Microphone checked if using Option A, or caption style decided if using Option B
- [ ] Section 9 read, so no disclaimer is cropped
- [ ] Section 12.4 read, so no workspace ID or personal data enters frame

---

## 14. Closing statement

This document is a recording plan. **No video was recorded, no footage was generated, no edit was produced, no caption track was created, and nothing was uploaded or published.** No external media service, cloud video platform, stock library, text-to-speech provider, or AI generation service was used, contacted, or configured. Every route, control label, badge, dataset value, and quoted sentence in this plan was read directly out of the ResistomeView source code during the audit that produced it, and nothing here describes a capability the application does not have.
