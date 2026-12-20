# Portfolio status

## 2026-12-20 · Vercel pre-deployment audit

- Added `site/vercel.json` and `site/build-static.mjs` to publish a static `site/dist` from Vercel’s `site` project root. Added a themed 404 and repointed five missing gallery images to byte-identical archived copies. The archive and shared media ship at their required paths. Source MOV files and the unused Float bundles stay outside the deployment output.
- Expanded `.gitignore` and removed both tracked Finder metadata files from Git tracking. Pattern checks across 1,299 working-tree paths and 1,236 reachable Git blobs found no credential matches or private configuration filenames. The HTML, CSS, and script scan found no absolute local filesystem paths.
- Audited 3,256 local HTML, CSS, and JS references for exact path casing. Verified 24 HTTP 200 responses, MP4 HTTP 206 range playback support, and a branded nested HTTP 404 in a local deployment-shaped preview. All portfolio video tags declare muted inline looping. The output contains 1,210 files totalling approximately 330 MB. Its largest file is 20.7 MB, and the repository scan found no media larger than 50 MB.
- All 26 standalone Lab files are byte-identical in the deployment output. The four demo pages have titles and lack explicit descriptions and favicons. Still Here’s optional Apple Wallet action requires a separate backend at `POST /api/wallet-pass`. Vercel project and DNS setup remain manual. See `site/README.md`. Lint and Git diff checks passed. The audit is available for review.

## 2026-12-15 · Homepage URL repair

- Fixed the unstyled homepage at the slashless `/site` URL. The root entry in `index.html` opens `/site/` over HTTP and uses the explicit HTML file for direct file previews. `site/index.html` canonicalizes the slashless route while preserving its query and anchor, and its stylesheet and script paths also resolve during local speculative loading.
- Verified `/`, `/site`, `/site/index.html`, and `/site` with a query and anchor in an isolated Chromium preview at 1440 px and 390 px. The tree, heading, theme toggle, and all eight thumbnails rendered, with no horizontal overflow, page exceptions, or failed HTTP requests. The Procedural Growth Organism hover clip advanced frames, then paused and restored the still on mouse leave. Lint and `git diff --check` passed. Standalone Lab files were untouched.

## 2026-12-15 · Koolio and Kiwi covers and Procedural Growth Organism

- The supplied `Koolio_casestudy Display.png` and `Kiwi_casestudy Display.png` now open their case studies and appear on Home, Work, and the Work preview sheets. About also uses the Koolio cover. Encoded URLs handle the spaces, thumbnails preserve the full 16:9 artwork, and the original interface screenshots remain in the case studies.
- Renamed the former Veil Colony listing, card, and preview action to Procedural Growth Organism. New Work preview links use `#project/procedural-growth-organism`; the old share hash still opens the same preview. The standalone demo path and every file under `site/lab/` remain intact.
- Created `assets/procedural-growth-organism-preview.mp4` from the supplied MOV. The 960 × 540 H.264 clip loads on mouse hover on Home and Work, plays muted and inline, loops, and returns to the still thumbnail on leave, error, or reduced motion.
- Updated `site/index.html`, `site/work.html`, `site/about.html`, both case study pages, `site/style.css`, `site/main.js`, `site/work-overlay.js`, and the Work preview registry and affected records. Build, lint, hover logic, video decoding, `git diff --check`, and the Lab Git comparison passed. All 50 unique local asset requests checked on the five affected pages returned HTTP 200. The desktop browser helper could not start, so visual hover playback and the browser console remain unverified.

## 2026-12-14 · Compact About chapter layout

- Tightened the chapter layout in `site/about-story.css` and simplified the chapter markup in `site/about.html`. Desktop uses a compact side-by-side composition with square media, smaller Instrument Serif titles, and 12 px Geist Mono copy and captions. Mobile stacks a smaller image and its copy. The opening greeting and larger serif numerals retain their hierarchy.
- The complete chapter, including its photo or video, rotates around the numbered dial’s center under the same fractional scroll progress. The outgoing chapter fades to zero at the handoff and is hidden when the next chapter takes over, so the two chapters never appear together. Reduced motion switches chapters immediately. The shared header and theme toggle remain in place. Individual Lab project files were untouched.
- Compared proportions against the attached screenshot because the live reference could not be opened. Verified all five chapters in Chromium at 1440 × 900 and 390 × 844 via `npx serve` from the repository root. At those widths media measured 166 × 166 and 158 × 119, respectively. Confirmed shared rotation in transit, one visible chapter at each stop, reverse navigation, no overflow, and zero console errors. Build, lint, About script syntax, reduced-motion checks, and `git diff --check` passed.

## 2026-12-14 · About scroll rotation and typography

- Refined `site/about.html`, `site/about-story.css`, and `site/about-story.js` so chapter headings and paragraphs arc together with the numbered wheel. They share damped fractional scroll progress, fade gently through the handoff, and settle with the active number on the guide. Mobile text stays within its own reading area during the transition. Reduced motion docks each chapter immediately.
- Set “Hi, I'm Soham.” to the homepage’s Instrument Serif scale. Chapter numerals use larger Instrument Serif, and the narrative, captions, and controls use 13 px Geist Mono. Labeled chapter 05 “Design Engineering” while preserving its prose, media, and existing anchor. The shared header and theme toggle remain in place. Individual Lab files were untouched.
- Previewed from the repository root with `npx serve`. Verified all five stops in Chromium at 1440 × 900 and 390 × 844, measured nonzero wheel and text rotation in transit and alignment at rest, checked that mobile copy fits when settled, and played the last chapter’s clip. The browser console was clear. Build, lint, About script syntax, reduced-motion behavior, local paths, and `git diff --check` passed. The live reference URL was unavailable during this pass.

## 2026-12-14 · About curiosity story

- Replaced the About entry point with the supplied introduction and five numbered chapters, from Photography through Interaction Design. The sticky story stage reveals one chapter at a time and rotates the left arc into a fixed horizontal guide. Wheel links, arrow keys, and previous/next controls all follow the same scroll position. Short screens and JavaScript-free visits show the complete story in normal document flow.
- Updated `site/about.html` and added `site/about-story.css` and `site/about-story.js`. The story uses local Instrument Serif and Geist Mono, frames existing portfolio media, and lets readers play the final motion study on demand. The unified header, theme toggle, and résumé/contact links remain available. About no longer loads the Float engine. Its source, bundle, and media remain in the repository, and individual Lab files were untouched.
- Used the supplied recording to review the wheel and axis because the live reference could not be opened. Previewed via `npx serve` from the repository root. Chromium confirmed all five chapters and aligned stop positions at 1440 × 900, mobile controls and dark mode at 390 × 844, and a readable stacked fallback at 320 × 580. The browser loaded the images, poster, and video and reported zero console errors. Build, lint, new-script syntax, reduced-motion logic, and `git diff --check` passed.

## 2026-12-14 · Centered About and orbital Float archive

- Centered the continuously visible About bio and links over a full-viewport Float canvas. The 27 photographs and two video loops travel on staggered, tilted 3D orbits. Projected card bounds drive a soft opacity falloff around the live bio bounds and viewport edges. The bio and scene have no visible frame or divider.
- Kept drag/orbit, pan, wheel zoom, hover specs, and click-to-focus. Focus fits a clear space beside or below the bio, and Escape returns the item to its current place in orbit. Reduced motion freezes orbital and video playback, renders on demand, and uses immediate focus changes. The shared navigation and theme toggle remain in place.
- Updated `site/about.html`, `src/float/styles.css`, `src/float/scene.js`, `src/float/scene/createScene.js`, `src/float/cards/cardLoader.js`, `src/float/cards/cardLayout.js`, and both controllers in `src/float/interaction/`. Added `src/float/cards/orbitLayout.js`, retired the superseded drift and tween helpers, and rebuilt `public/float/scene.js`. Individual Lab files were untouched.
- Checked Chromium at 1440 × 900 and 390 × 844 using `npx serve` from the repository root. Confirmed all 29 media loaded, the borderless bio stayed centered through zoom and drag, and focused media and the specs label fit below the bio on mobile. The console was clear. Build, lint, orbital continuity, projected clearance, reduced-motion focus logic, and `git diff --check` passed.

## 2026-12-14 · Kiwi and Koolio case study baseline

- All four active case studies now use Kiwi and Koolio’s 920 px editorial grid. The masthead aligns with the story, section links sit in a sticky left rail on desktop, and the rail becomes a compact left-aligned list on mobile. Section labels and Overview credit labels share a column, while credit values align with the prose. Media spans the article, captions use Geist Mono, and links darken on hover or selection. All four use the same header and compact contact footer.
- Updated `site/case-editorial.css`, `site/kiwi-case-study.html`, `site/koolio-case-study.html`, `site/manthan-case-study.html`, and `site/tipsy-tiger.html`. Manthan retains its identity explorations and applications. Tipsy Tiger retains its packaging, recipe card, and campaign galleries. The source comparison confirmed all four retained their case study copy, links, section IDs, and media attributes. The standalone Lab tree matches `HEAD`.
- Checked all four in Chromium at 1440 px and 390 px via `npx serve` from the repository root. Confirmed aligned columns, no page overflow or console errors, and visible content after quick mobile navigation. Checked Koolio’s active Research link at 889 px and confirmed that the selected text darkens without an underline. Build, lint, reduced-motion logic, and `git diff --check` passed.

## 2026-12-14 · Shared case study layout

- Koolio, Kiwi, Manthan, and Tipsy Tiger now share the Manthan and Tipsy Tiger editorial baseline in `site/case-editorial.css`. The pages use the same 1120 px maximum width, opening title and credits grid, light-surface section notes, media spacing, Geist Mono captions, header, and footer. Koolio and Kiwi keep their section links in a left rail on wide screens and a compact list at narrower widths. Active links darken without an underline.
- Updated `site/koolio-case-study.html`, `site/kiwi-case-study.html`, `site/manthan-case-study.html`, and `site/tipsy-tiger.html`. Removed the superseded `site/case-resume.css`. All four now load the existing `site/case-editorial-motion.js` and vendored GSAP. The source comparison confirmed all case study text, section IDs, media attributes, and original link destinations were preserved. The standalone Lab tree matches `HEAD`.
- Previewed all four in Chromium via `npx serve` from the repository root. At 1440 px and 390 px, the lead media and Overview headings shared the same left edge across pages, with no horizontal page overflow. A short mobile viewport confirmed reveals across all four during rapid scrolling, with no fully hidden content or console errors. Koolio’s Research link darkens without an underline, and Kiwi’s diagrams scroll independently and its videos load. Build, lint, motion script syntax, the reduced-motion logic check, and `git diff --check` passed.

## 2026-12-14 · Case study Overview alignment

- Role and Team labels share the Overview heading’s left column, and their values align with the Overview prose. Updated `site/case-resume.css` and the stylesheet links on Koolio and Kiwi.
- Verified matching column edges in Chromium at 889 px on Koolio and 390 px on Kiwi, with no horizontal overflow. `git diff --check` passed.

## 2026-12-14 · Active case study links

- Active and hovered section links in Koolio and Kiwi use darker text without an underline. Updated `site/case-resume.css` and the stylesheet links on both pages.
- Verified the active and inactive colors and no underline in Chromium on desktop Koolio and 390 px Kiwi. `git diff --check` passed.

## 2026-12-14 · Case study section rails, captions, and GSAP reveals

- `site/case-resume.css`, `site/koolio-case-study.html`, and `site/kiwi-case-study.html` restore the left section rail and widen the desktop shell to 920 px. The title and article align on the same left edge, and `Product design / Ownpath` fits on one line. At narrow widths, section links form a left-aligned list and the metadata sits above the summary.
- `site/case-editorial.css`, `site/manthan-case-study.html`, and `site/tipsy-tiger.html` place the existing notes on the page surface and set captions in Geist Mono. `site/case-editorial-motion.js` uses the vendored GSAP and IntersectionObserver for one-shot reveals. It leaves content visible until a reveal starts, clears inline styles when it settles, and disables motion through the reduced-motion media query. These pages keep their visual-first layout.
- Checked all four pages in Chromium at desktop and mobile widths. Confirmed no horizontal overflow, the Koolio Reflection link, visible notes after fast scrolling, cleared GSAP styles, and no console errors. Build, lint, syntax and reduced-motion logic checks, and `git diff --check` passed. The standalone Lab tree matches `HEAD`.

## 2026-12-14 · Visual-first Manthan and Tipsy Tiger layouts

- Removed the in-page sidebars in `site/manthan-case-study.html` and `site/tipsy-tiger.html`. Each opens with a short introduction and compact role and team details, followed by the lead image. Manthan’s timeline remains in the opening credits.
- `site/case-editorial.css` now uses a single centered column, 14–24 px note padding, smaller caption blocks, and wider gaps between visual groups. Manthan groups identity studies and applications around full-width images. Tipsy Tiger groups packaging, recipe cards, and social campaign artwork. Existing reveals move 8 px and respect reduced motion.
- Compared all text, image sources, alt text, and dimensions with the previous pages. Manthan retained all prose and 13 figures. Tipsy Tiger retained its copy and 15 figures. The shared header and theme control match the previous versions. No standalone Lab files changed.
- Verified both pages in Chromium at 1280 px and 390 px via `npx serve` from the repository root so shared assets resolve. The desktop lead figures measured 1120 px wide and the opening notes 131 px tall for Manthan and 106 px for Tipsy Tiger, with the same dimensions before and after reveal. Confirmed the Tipsy Tiger packaging pair uses equal frames, the image viewer works, and the browser console was clear. Build, lint, and `git diff --check` passed.

## 2026-12-14 · Résumé layout for Koolio and Kiwi

- `site/koolio-case-study.html` and `site/kiwi-case-study.html` now use the Résumé shell, 680 px maximum container, masthead, section-label grid, detail markers, text hover colors, and compact contact footer. Existing in-page section links and previous and next project links remain accessible. The fixed theme control and Work’s active navigation state remain available.
- `site/case-resume.css` aligns text to the content column and lets figures, galleries, and videos span both columns. It presents metrics and metadata in right-aligned rows and uses the existing reduced-motion-aware reveals. `site/style.css` shares the Résumé label and detail-marker styles with the case studies.
- Compared all article text, IDs, link destinations, and media attributes against the versions before the refactor. Verified Résumé, Koolio, and Kiwi in Chromium at 1280 px and 390 px, including matching column widths, text hover, full-width media, Kiwi’s scrollable diagrams and video sources, case navigation, and zero console errors. Manthan and Tipsy Tiger still use their editorial layout. Build, lint, `git diff --check`, and the standalone Lab Git comparison passed.

## 2026-12-14 · Manthan, Tipsy Tiger, and Koolio case studies

- Reworked `site/manthan-case-study.html` and `site/tipsy-tiger.html` with short introductions, role and team details, dark note and caption panels, and alternating visual layouts inspired by [Amy Martino’s JBF case study](https://www.amymartino.com/jbf). Preserved Manthan’s existing prose, headings, credits, captions, and images. Tightened Tipsy Tiger’s write-up and kept all 15 images.
- Added `site/case-editorial.css` for the two redesigned pages. It uses the existing IntersectionObserver reveal with opacity and a 14 px transform and disables the editorial motion for reduced-motion preferences. Shared navigation, theme toggle, and image viewer remain available.
- Updated `site/koolio-case-study.html` from the supplied `koolio.md`, including the seven numbered solution sections, revised research and reflection, and the distinction between target metrics and verified outcomes. Kept all 11 screenshots, original section anchors, and links.
- Previewed the three pages in Chromium with `serve` running from the repository root so shared media resolve. Checked the two editorial layouts at 1280 px and 390 px, verified the note’s layout dimensions before and after reveal, checked Koolio’s links and metrics, and confirmed the Tipsy Tiger image-viewer caption. Browser console, build, lint, `git diff --check`, reduced-motion logic check, and `site/lab/` Git comparison passed.

## 2026-12-14 · Text-only case study extraction

- Added Markdown for Koolio, Kiwi, Manthan School, and Tipsy Tiger under `extracted-case-studies/`. Distinct versions from the active site, earlier HTML, archived Framer pages, and the archived Markdown transcript appear under their source labels. The files preserve wording, section order, figures’ captions and alt text, metrics, and text links.
- The folder also contains the Work listing and JavaScript preview copy for MiniSynth, Still Here, Veil Colony, and Field Station. Each full case study includes its JavaScript preview copy. Kiwi, Manthan School, and Tipsy Tiger identify their archived Framer components and search indexes.
- Checked 596 HTML text blocks and alt-text entries against the extracts, cross-checked the archived component and search-index copy, and verified the Markdown’s local links and absence of media embeds. `git diff --check` passed.

## 2026-12-14 · Local preview restarted

- Started the repository-root preview at `http://127.0.0.1:8765/`. Home and About returned HTTP 200. Build and lint passed.

## 2026-12-14 · Menu pill docking and return

- `site/main.js` saves the visible pill’s viewport bounds and uses them to animate the destination pill into place over 540 ms. Home ↔ section navigation moves the pill between the project strip and the header. The current-tab background slides between section links, and browser Back and Forward use the same position handoff. Reduced motion skips the glide and cancels it if the preference changes mid-animation.
- `site/style.css` removes backdrop blur from the shared header and keeps the theme toggle fixed outside the pill. The transition animates only the pill’s position and size and the active marker. Updated shared script and stylesheet versions in the ten top-level `site/*.html` pages. `site/lab/` remains identical to `HEAD`.
- Used the attached recording to review the motion because the live reference could not be fetched. Verified Home → About → Lab, Work, return by the brand link, and browser Back in Chromium at desktop and 390 px widths. Measured the pill in motion, confirmed the header stayed at full opacity, and checked that pill and header filters computed to `none`. The browser console was clear. A focused reduced-motion script check, build, lint, and `git diff --check` passed.

## 2026-12-14 · About Float media boundary

- Float renders and receives input inside a clipped viewport to the right of the bio, with a responsive gap between them. On narrow or short screens, the stage stacks above the bio with its own gap and the page can scroll if the stack exceeds the viewport.
- Orbit angles, pan target, and zoom distance are bounded. Photo and video positions fit the stage’s own frustum, and archive drift oscillates within a fixed angle. Focus and its camera-specs label stay inside the stage and refit on resize. Reduced motion disables drift, hover and focus tweening, damping, and autoplay.
- Updated `site/about.html`, `src/float/styles.css`, `src/float/scene.js`, `src/float/scene/createScene.js`, `src/float/cards/cardLoader.js`, `src/float/interaction/focusController.js`, `src/float/interaction/hoverController.js`, and the rebuilt `public/float/scene.js`. Build, lint, and `git diff --check` passed. `site/lab/` matches `HEAD`.
- Checked the desktop exclusion boundary in Chromium while dragging across the bio, zooming in and out, panning by keyboard, and focusing two different photos. At 390 px checked the stacked gap, a photo reframing across resize, and a focused video with its label above the bio. No console errors. Physical touch and reduced-motion browser emulation remain open.

## 2026-12-14 · Geist body copy, wider case studies, and subtle menu states

- Restored the original Geist body treatment at 15 px with 1.65 line-height across portfolio pages, case study prose, and modal summaries. Monospaced navigation and interface labels keep their existing typography.
- Widened the four standalone case study containers to a 1320 px maximum and gave the article column more room beside the section navigation. Paragraphs keep their 72-character measure and the mobile layout still stacks.
- Restored the top menu’s text-only hover and soft active fill. The homepage profile pill keeps a slight tint and its dropdown uses the original soft hover surface. Reduced-motion rules still apply.
- Modified `site/style.css`, `site/portfolio-ui.css`, `site/koolio-case-study.html`, `site/kiwi-case-study.html`, `site/manthan-case-study.html`, and `site/tipsy-tiger.html`. `site/lab/` still matches `HEAD` and has no working-tree changes.
- Build, lint, and `git diff --check` passed. Chromium confirmed Geist across all four case studies, the Work modal, About, and Résumé. Kiwi’s article column measured 1135 px at a 1440 px viewport and fit at 390 px without horizontal page overflow. The menu hover and active states rendered with zero console errors. Physical touch testing remains open.

## 2026-12-14 · Lab protection, text CTAs, and continuous navigation

- Restored `site/lab/minisynth/index.html` and `site/lab/still-here/index.html` to their original contents. The entire `site/lab/` tree matches `HEAD`, with no staged or unstaged changes. `AGENTS.md` now records the boundary around standalone Lab files.
- The four primary Work preview modules (`koolio.js`, `kiwi.js`, `manthan.js`, and `tipsy-tiger.js`) in `site/data/case-studies/work/` now give two sentences of project context alongside their full case study links. Lab and Art Direction previews still show the media only.
- `site/portfolio-ui.css` and `site/style.css` share résumé-style text colors with CTA links. Hover darkens the text without a background or border. The transition respects reduced motion.
- All ten top-level pages under `site/` include About in their navigation markup. Home keeps its current profile pill and dropdown in the project strip. On navigation, `site/main.js` settles the Home or subpage pill over a few pixels, or slides the active background between subpage links. The header itself stays visible and the theme toggle stays fixed outside it. Résumé keeps its sticky header in the page flow so it clears the mobile content.
- Build, lint, `git diff --check`, the all-page menu audit, and the Lab Git comparison passed. Chromium verified Home → About → Work, the return to Home, the active slide at 320 px, the fixed theme toggle, the boxless CTA color shift, Work write-up, Lab’s empty visible text, and the mobile Résumé header clearance. Physical touch and browser reduced-motion emulation remain open.

## 2026-12-14 · Profile pill, CTA styling, and body copy

- The homepage’s `Soham Mundhe` pill links to About. Hover opens About, Résumé, and Reach out with a 90 ms entry delay and 200 ms exit grace period. Keyboard focus and Arrow Down expose the links, and Escape dismisses the dropdown.
- `site/portfolio-ui.css` sets body copy in 13 px Geist Mono with 1.7 line-height and defines shared CTA colors, borders, and darkening transitions for both themes. Page headings retain their own typography. Portfolio dialogs, case study actions, page links, contact actions, MiniSynth, and Still Here use the shared styles. Reduced motion skips the CTA transitions.
- Updated `site/index.html`, `site/main.js`, `site/style.css`, `site/portfolio-ui.css`, `src/float/styles.css`, `site/about.html`, `site/work.html`, `site/work-overlay.js`, `site/visual-exploration.html`, `site/resume.html`, `site/experimentation.html`, all four standalone case-study pages, and the MiniSynth and Still Here `index.html` files.
- Chromium checks covered profile hover and pointer travel, keyboard opening and Escape, direct About navigation, darker CTA backgrounds in About and the Work dialog, matching computed type in About, the Work gist, a full case study, Résumé, and both interactive demos, plus 390 px Home and Résumé layouts. Build, lint, and `git diff --check` passed. Physical touch and reduced-motion browser emulation remain open.

## 2026-12-14 · Work and Lab project previews

- `site/data/case-studies/work/` contains `koolio.js`, `kiwi.js`, `manthan.js`, `tipsy-tiger.js`, `minisynth.js`, `still-here.js`, `veil-colony.js`, and `field-station.js`. Its `index.js` maps project slugs to individual previews.
- `site/data/case-studies/lab/` contains `visual-exploration-01.js` through `visual-exploration-28.js`, `social-feed.js`, and `fintech-landing.js`, indexed by its own `index.js`. Each file lists the media to show, with accessible labels and intrinsic dimensions.
- Work opens a role, short gist, top case study or demo link, and cover. Lab opens the artwork with an accessible close button and playback controls for video. The full articles stay on their existing routes. Preview modules use the documented HTTP server. Work’s regular card links still reach the original case studies and demos when opened directly from disk.
- Updated `site/work.html`, `site/work-overlay.js`, `site/visual-exploration.html`, `site/lab-overlay.js`, `site/project-preview-dialog.js`, `site/style.css`, and `package.json`. Build, lint, and `git diff --check` passed. Chromium checks at 1280px and 390px covered all eight Work previews, the Koolio full route, the Interactive count, a Lab still and motion piece with empty visible text, backdrop and Escape close, browser Back, focus return, and mobile fit. Browser reduced-motion emulation and physical touch testing remain open.

## 2026-12-14 · Local preview

- `npm run build`, `npm run lint`, and `git diff --check` passed. The repository-root preview is running at `http://127.0.0.1:8765/`. Home and About both returned HTTP 200.

## 2026-12-14 · Home → header GSAP handoff

- Navigating from `index.html` into any sub-page now records a short-lived `sessionStorage` handoff (`portfolio-nav-handoff`: `fromHome`, `sourceRect` from `.home-strip-identity`, `timestamp`, ~1500ms TTL). Modifier-clicks, mailto, and home itself are skipped.
- Non-home pages load vendored GSAP once (before `main.js`), boot a `nav-handoff` class before paint when the flag is fresh, then settle `.header-inner` into the pinned Profile / Work / Lab / Résumé header with a ~0.42s `power3.out` fromTo. The fixed `.theme-dock` is never tweened.
- Direct visits, refreshes, stale flags, `prefers-reduced-motion: reduce`, and the résumé chrome screen skip the tween and render the final pinned header immediately. Storage is cleared on consume.
- Modified: `site/main.js`, `site/style.css`, `site/index.html`, and all non-home `site/*.html` pages that share the unified header (Work, Lab, Experimentation, About, Résumé, four case studies).
- Verified in Chromium over HTTP: Home → About and Home → Koolio settle cleanly; direct About/Work loads stay final-state with no jump; stale handoff ignored; theme dock toggles Light/Dark in the top-right; no leftover `nav-handoff` class or storage after settle. Open: physical mobile check and reduced-motion emulation in DevTools.

## 2026-12-14 · Unified nav and fixed theme dock

- Every non-home page in `site/` now shares the same top menu: profile / brand link to Home, plus `Work`, `Lab`, and `Résumé`. About was removed from that pill; theme controls were removed from inside the header.
- A fixed `.theme-dock` Light/Dark toggle sits in the top-right corner on all pages, including `index.html` and the About Float canvas overlay. Theme still boots from `localStorage` via the early `data-theme` script to avoid a flash.
- `index.html` keeps its hero and project strip layout. The strip’s ··· menu is now About, Résumé, and Reach out. About uses `site-header--overlay` so the shared nav sits above the 100vw × 100vh canvas without blocking orbit.
- Verified Work, About, and Home in Chromium: matching dock position, shared nav labels, theme toggle present once per page, Work → Lab and Home dock links resolve. Remaining open: physical mobile check and reduced-motion emulation.

## 2026-12-14 · About interact-hide bio and headline-only serif

- `site/about.html` keeps the full-viewport Float board, minimal header (profile + Work + Lab), zero footer, and no experience list. The bio stays plain left-center type with no card chrome.
- Instrument Serif italic is limited to the main headline (`Many interests. One designer.`). Eyebrow, greeting, paragraphs, and links use Geist Mono at the smaller size.
- The bio starts visible and uses pointer pass-through (links stay clickable) so orbit/hover reach the canvas under the copy. It fades out on stage pointer-down, orbit/drag, wheel/keyboard zoom, card hover, or media focus, and returns when that gesture ends—no inactivity timer. `prefers-reduced-motion` keeps the copy readable. Media placement is biased further right of the opener.
- Float still loads the 18 archive photos, 2 motion loops, and 9 About photographs. Rebuilt `public/float/scene.js` and updated `src/float/styles.css`.
- Verified over HTTP in Chromium: headline serif vs mono on the rest, bio visible on load, hide on canvas pointer interaction (not only click-to-focus), media resolving, Work/Lab links intact. Node syntax check on `src/float/scene.js` passed. Browser reduced-motion emulation and physical device checks remain open.

## 2026-12-14 · About idle bio and minimal header

- Earlier pass restored the minimal header, borderless bio, About media in Float, and a 3-second idle reveal. That idle timer is superseded by the interact-hide behavior above.

## 2026-12-14 · About spatial board

- `site/about.html` is a single locked viewport. The floating Home link is the only page navigation. The header, footer, experience list, and trailing About sections were removed to make room for the spatial board.
- `src/float/scene/bioCard.js` mounts the original bio markup as a CSS3DObject in the same Three.js scene and renders it with Float’s camera. The opening card sits left of center at world `y = 0`. Clicking it or pressing Enter frames the card with a GSAP camera tween. Escape restores the previous view, and the résumé and contact links remain native anchors.
- `src/float/scene.js` binds the original OrbitControls to the full board and enables ordinary wheel zoom. `src/float/interaction/focusController.js` keeps the media focus tween and HUD, frames selected media in the center, and returns to the preceding orbit target. `src/float/styles.css` locks document scrolling and styles the card and Home pill. The checked-in browser bundle was rebuilt.
- Verified over HTTP in Chromium at 1280 × 800 and 390 × 844. Confirmed the CSS3D projection, zero document scroll, wheel zoom, drag orbit, keyboard pan, bio focus and return, media hover and focus, and Home and résumé navigation. Checked the contact URI and relative module and asset paths. Build, lint, and `git diff --check` passed, and the browser console was clear. Direct `file://` browser verification remains open.

## 2026-12-14 · Restored the original Float engine in About

- `site/about.html` removes the horizontal media strip and mounts Float in a viewport-wide, viewport-height hero. The original bio and links sit in a foreground layer with a protected center and pass-through pointer handling around the text. The experience list follows the hero.
- `src/float/scene.js` now uses Float’s original scene, camera and OrbitControls tuning, seeded card layout and depth, rounded-corner shader, GSAP float/hover/focus motion, and `#focusSpecsAnchor` display. The integration scopes them to About, adapts card placement and focused views around the bio, preserves ordinary wheel scrolling, and leaves out webcam and hand tracking. Three.js 0.134.0 and GSAP 3.12.5 match Float’s original versions.
- `public/float/scene.js` is a classic bundle. HTTP uses the individual textures in `public/float/media/`. Direct file previews load origin-clean image and video data from `public/float/local-media.js`, generated by `src/float/pack-local-media.js`. Rebuild both outputs with `npm run build`.
- Verified the full-viewport WebGL canvas, media and bio layering, hover specs, click-to-focus, Escape, ordinary wheel scrolling, and mobile canvas rendering in Chromium via the repository-root HTTP server. Build, lint, media-path checks, and `git diff --check` passed. Direct `file://` rendering still needs a manual browser check because the browser automation surface permits HTTP and HTTPS only.

## 2026-12-14 · Float on About

- Integrated Float into `site/about.html` without changing the original bio, résumé link, contact link, or later About content. `src/float/` owns the Three.js scene, OrbitControls, GSAP motion, media-focus HUD, static gallery, and visibility lifecycle. The canvas stays inside the About introduction, with media and text notes around the central bio. Normal wheel input scrolls the page; Shift + wheel zooms the scene.
- `public/float/media/` holds 18 optimized photographs from the supplied Float ZIP and two seven-second silent loops repurposed from existing portfolio motion pieces. The ZIP contained no video assets. The package manifest and lockfile pin Three.js, GSAP, and esbuild. `public/float/scene.js` is the checked-in browser bundle, rebuilt with `npm run build`.
- The scene mounts when visible on eligible desktops, pauses when off-screen or when the page is hidden, and releases WebGL and media resources when removed. Small screens, reduced motion, data-saving preferences, and unavailable WebGL leave the static media gallery available. The archive was read directly, so no `_float-reference/` directory needed removal.
- Verified desktop rendering, hover captions, drag, photo cycling, Pause/Resume, normal wheel scrolling, off-screen pause and return, and the 390px fallback with canvas disposal in Chromium. `npm run build`, `npm run lint`, and `git diff --check` passed. Browser reduced-motion emulation and physical mobile-device testing remain open.

## 2026-12-14 · Complete Work case studies in the modal

- Koolio, Kiwi, Manthan School, and Tipsy Tiger now render their complete standalone articles in the Work modal. `site/work.html` removes the four duplicate summaries, and `site/work-overlay.js` loads the canonical articles, promotes their lead media and documented metadata, and preserves the complete narrative, captions, media, outcome notes, and links. MiniSynth, Still Here, Veil Colony, and Field Station retain their compact content and demo actions.
- `site/style.css` styles the long-form header, metadata, highlights, full-width artifacts, galleries, and impact sections. The four standalone HTML sources supply the original content, with intrinsic media dimensions added where missing and structured role, team, and timeline fields where documented.
- Existing `work.html#project/<slug>` links still open directly. Next Case Study updates the fragment in place and resets the sheet scroll. The background lock, focus trap and return, and Escape and backdrop dismissal remain in the shared modal. The full article uses the local HTTP preview or deployed site; direct file previews offer the standalone article instead.
- Verified all four full articles in Chromium, including the original section sets, 48 inline images, two Kiwi videos, and the difference between reported outcomes and targets. At 390px checked the scrollable diagrams, sticky close, no sheet overflow, and reset from a deep scroll position. Verified Next, browser Back, and focus return. All three syntax checks in `AGENTS.md`, the overlay script syntax check, and `git diff --check` passed. Browser reduced-motion emulation remains open.

## 2026-12-14 · Lab migration and shared editorial layout

- `site/work.html` moves MiniSynth, Still Here, Veil Colony, and Field Station into Work, bringing the total to eight. The Interactive filter groups the four migrated projects. Their original titles, descriptions, covers, metadata, and demo destinations are preserved. `site/work-overlay.js` gives their modals project-specific demo links and includes them in the eight-project navigation.
- `site/visual-exploration.html` opens directly into the Art Direction collection. All 30 artworks and motion pieces remain available, with their original image descriptions, captions, playback controls, and image viewer. `site/index.html` updates the homepage strip’s accessible label to reflect the move.
- `site/style.css` shares the rounded, staggered editorial grid between Work and Lab, with mobile stacking and viewport fade, lift, and scale effects guarded by reduced-motion preferences. Work’s filters and list view remain available.
- Verified in Chromium at 1280px and 390px. Checked all four migrated modal routes and demo destinations, the Interactive count, focus return, the mobile Field Station deep link, Work list view, and Lab’s 30-piece gallery, scroll reveals, and image viewer. All three syntax checks in `AGENTS.md`, the overlay script syntax check, and `git diff --check` passed. Browser reduced-motion emulation remains open.

## 2026-12-14 · Work case-study overlay

- `site/work.html` adds a shared dialog and four editorial case-study summaries with existing project media, documented metadata, and links to the full standalone studies. The original Work card links remain valid for modified clicks and when JavaScript is unavailable.
- `site/work-overlay.js` opens projects in place at `work.html#project/<slug>`, handles direct links and browser Back/Forward, and cycles projects without adding a separate history entry for each one. It also locks the background, restores the original scroll and card focus, and handles Tab, Shift+Tab, Escape, the close button, and backdrop clicks.
- `site/style.css` adds a centered desktop sheet, full-height mobile layout with sticky close control, and entrance and exit transitions that respect reduced motion.
- All three syntax checks from `AGENTS.md`, a syntax check for `site/work-overlay.js`, and `git diff --check` passed. In Chromium over HTTP, verified all four routes, cycling, direct entry, Back/Forward, focus wrapping and return, exact desktop scroll restoration, and independent mobile reading scroll at 390 × 844. Browser reduced-motion emulation and direct `file://` preview remain unverified.

## 2026-12-14 · Homepage project titles and previews

- `site/index.html` and `site/style.css` add centered project titles on hover and keyboard focus. The labels are absolutely positioned inside the scroll area, so revealing them leaves the thumbnails in place.
- `site/main.js` starts Kiwi’s existing muted 8.5-second loop after a short hover, fades it in once playing, and pauses it on pointer exit, pointer press, page hide, or a motion preference change. The other seven projects use their static images. Reduced motion keeps the titles and skips playback and lift.
- Chromium checks covered lazy loading, playback, pause, static fallback, keyboard focus, and horizontal scrolling at 390px. A focused script check covered reduced motion and a canceled hover. Physical touch and browser reduced-motion emulation remain open.

## 2026-12-14 · Editorial Work grid

- `site/work.html` and `site/style.css` turn the default Work grid into staggered, large rounded cards with project titles and services below each image. All four destinations, categories, and original descriptions are retained. Filters and list view still work.
- The grid stacks at mobile widths. Cards reuse the shared viewport reveal with a gentle fade, lift, and scale. Reduced motion suppresses the card reveal and image zoom.
- Verified staggered card bounds, viewport reveals, filtering, list view, and no console errors at desktop width. Verified four-card stacking at 390px and followed the Kiwi link to its case study. All three Node.js syntax checks in `AGENTS.md` and `git diff --check` passed for both updates.
- Refined the second-row offset in `site/style.css` so Manthan School appears before Tipsy Tiger in the visual scroll order, including under the Brand filter. Rechecked desktop reveals at 1280px, the 390px stack, and all four project destinations and cover files. Re-ran the three syntax checks and `git diff --check` with zero errors. Browser reduced-motion emulation remains open.

## 2026-12-14 · Homepage hierarchy and scroll transition

- `site/style.css` gives the opening quote more presence, rebalances the space around the tree and project strip, and keeps the identity pill and eight-thumbnail row. It also tunes thumbnail lift and shadow and uses a shorter scroll distance on mobile.
- `site/main.js` maps vertical scroll to eased scale and opacity changes through a single animation frame at a time. The tree and quote recede as the projects grow, and the effect reverses on scroll up. The tree canvas allows vertical touch scrolling. `site/index.html` updates the stylesheet and script cache versions.
- At 1280 × 720 and 390 × 844 in Chromium, verified the opening, project-focused state, and reversal. Also verified desktop hover, mobile-width horizontal scrolling, no horizontal page overflow, and an error-free homepage console. All three syntax checks in `AGENTS.md` and `git diff --check` passed. A focused script check verified frame coalescing, reversal, and that reduced motion skips the scroll animation.
- Browser emulation of reduced motion and physical touch-device testing remain open.

## 2026-12-14 · Homepage project strip

- `site/index.html` retains the animated tree and headline and hides the existing homepage header and footer. The new strip links to Koolio, Kiwi, Manthan School, Tipsy Tiger, MiniSynth, Still Here, Veil Colony, and Field Station. Its identity menu provides Work, Lab, About, Résumé, Email, and theme controls.
- `site/style.css` preserves the hero typography and tree spacing and styles the responsive strip, divider, thumbnails, hover lift, and overflow fade using the portfolio’s visual tokens.
- `site/main.js` adds wheel and mouse-drag scrolling, keeps native horizontal scrolling, and handles menu dismissal and theme state.
- All three Node.js syntax checks in `AGENTS.md` and `git diff --check` passed. All eight thumbnail images and destinations resolved. Verified the homepage at 1280 × 720 and 390 × 844 in Chromium, including wheel direction, drag without navigation, menu dismissal, theme switching, and links to one Work and one Lab project. The Work case study still shows its header and footer. Physical touch-device testing remains open.

## 2026-12-14 · Repository onboarding

- Reviewed the active static portfolio, its shared UI and scripts, the Lab demos, and the archived versions. Added `AGENTS.md` with the repository map, preview and validation commands, and handoff instructions. Application files are unchanged.
- All 269 local HTML references checked across the root entry point, active portfolio, and Lab pages resolved. The check covered local `href`, `src`, and `poster` references, plus fragments on the inspected pages. Node.js syntax checks passed for `site/main.js` and both handwritten Lab sketches. Browser interactions and external links remain unverified.
- `site/experimentation.html` exists but has no incoming links from the active pages. Confirm its intended place in the portfolio before changing navigation.
- `site/README.md` still describes three case studies and omits the Lab demos and the home hero’s animation dependencies. MiniSynth and Still Here currently have prebuilt bundles with no source project or build instructions in this repository.
- Feature development is awaiting the owner’s confirmation.
