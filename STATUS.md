# Portfolio status

## 2026-12-26 · GitHub release preparation

- Prepared the Home build choreography, shared navigation polish, Work previews, About copy, and Lab slider for main. Reconnected three Work cards to their existing standalone routes and preview slugs while preserving their display titles. Removed the About jumper whose target was missing.
- Verified the release with build, static packaging, lint, Git whitespace checks, and a local link audit. The 26 standalone Lab files match Git in source and deployment output.

## 2026-12-26 · Home formation and docking polish

- Updated `site/index.html`, `site/home-archipelago.css`, and `site/home-archipelago.js`. Home keeps its top header out of layout and keyboard navigation until the explicit profile docking state. Subpage navigation works as before.
- The scene viewport uses standard and WebKit radial masks with a vignette using the current page background. Light and dark share the same edge treatment. The scene retains its original paper palette.
- The bottom action pill appears about 2.4 seconds into island formation, with a shorter ease-out and immediate entry under reduced motion. The completed-build and fallback paths still reveal the strip, and teardown cancels a pending entrance.
- Build, packaging, lint, and diff checks passed. Chromium passed in both themes on desktop and reduced-motion mobile with zero console errors or missing requests. Verified the hidden header, explicit dock, early pill during formation, and theme-matched viewport edges. All 26 standalone Lab files match Git in source and deployment output.

## 2026-12-26 · Navigation, radius, and Lab index polish

- The shared pill is visible on all 12 current portfolio routes, including Home and Lab. Its circular avatar links Home and reveals Design Engineer on hover or keyboard focus. Links are ordered About, Work, Lab, Résumé. The homepage project strip and About handoff still work.
- Shared styles use 7 px controls, 10 px pills, and a 12 px card token, with 10–14 px Work card variants. The Lab slider keeps 22 visual studies and separates adjacent rendered cards by 32 px using vertical translation and inset clipping. Field Station, Procedural Growth Organism, MiniSynth, and Still Here remain available through their existing Work links and outside the Lab index.
- Reconnected three Work cards to the existing exact-case covers. Verified both case study covers, the avatar, and the six Mini-Island texture names in the published output. All 26 standalone Lab files match HEAD in source and build.
- Build, packaging, lint, and diff checks passed. Local Chromium served the packaged `site/dist` output and passed all 12 routes on light desktop and dark mobile with zero console errors or missing requests. Verified navigation order, avatar hover/focus and Home link, radius tokens, Lab track spacing at rest and during a partial drag, exclusions, and homepage handoff.

## 2026-12-26 · Lab slider lifecycle, spacing, and motion

- Updated `site/lab-slider.js` and `site/lab-slider.css`. Each mount starts at index 001 with fresh card nodes and cleared render state. Teardown cancels the frame and wheel timer, detaches input listeners, releases pointer capture, disconnects the resize observer, and unloads previews. History restoration mounts one fresh instance. Video sources are released outside the nearby media window.
- The vertical track measures adjacent rendered card heights and adds a 24 px gap. Each frame applies translation, distance-based insets, and stacking while preserving media proportions. A critically damped settle brings the track to an integer index. Clicks require less than 6 px of pointer travel and a card within 0.35 of center. Reduced motion snaps directly.
- Build, packaging, lint, and diff checks passed. Chromium passed in both themes on desktop and mobile with zero console or request errors, including repeat reloads, back/forward, repeated mount/teardown, fractional clipping during a halfway drag, measured spacing, fast drags, wheel and keyboard input, preview playback and unloading, and reduced-motion swipe. All 26 standalone Lab files match Git in source and deployment output.

## 2026-12-23 · Lab rolodex inset clipping

- Updated `site/lab-slider.js` to calculate the supplied top/bottom and side inset percentages and distance-based stacking from the live slot on each frame. Cards keep their natural layout dimensions and use vertical translation. Steps span 42% of the track height so adjacent strips appear inside the viewport.
- Build, packaging, lint, and diff checks passed. Local Chromium verified the clipping and stacking, vertical drag/swipe/wheel and keyboard navigation, Procedural Growth Organism playback, reduced motion, and the 26 click targets in light and dark mode. All 26 standalone Lab files match HEAD in source and deployment output.

## 2026-12-23 · Full-viewport Lab rolodex

- Updated `site/lab.html`, `site/lab-slider.css`, and `site/lab-slider.js`. The rolodex owns the viewport without document scrolling, header, or footer. The corner link and Escape return to the full visual-exploration archive. Escape closes an open artwork dialog first. The theme control remains available.
- Kept intrinsic media sizing with room for the corner controls, and kept title and index opacity and vertical offsets tied to the live slider position. The settled Procedural Growth Organism still plays the browser-ready MP4 from the existing MOV source. Wheel, drag, swipe, keyboard navigation, click filtering, and reduced motion remain supported.
- Build, packaging, lint, and diff checks passed. Local Chromium verified the full-viewport framing, natural media ratios, both exit methods, all 26 click targets, and gestures on desktop and mobile in both themes with zero console errors or 404s. All 26 standalone Lab files match HEAD in source and deployment output.

## 2026-12-23 · Vertical, unboxed Lab slider

- Updated `site/lab.html`, `site/lab-slider.css`, and `site/lab-slider.js`. Wheel, drag, swipe, and Up/Down now browse vertically. The media, title, and three-digit counter use the same frame position, with the counter next to the right-side arrow. Mobile keeps the labels directly below the media.
- Removed display card backgrounds, borders, rounding, and side insets. Media uses intrinsic proportions and fits within the viewport's available width and height. Clicking still opens the linked demo or media dialog. The settled Procedural Growth Organism still plays the existing muted browser-ready MP4, and reduced motion retains immediate stepping and a still preview.
- Build, packaging, lint, and diff checks passed. Chromium on desktop and mobile verified portrait, near-square, and landscape media dimensions in both themes, plus vertical wheel, drag, swipe, frame synchronization, and all 26 click targets with no console errors or 404s on the slider. All 26 files under `site/lab/` still match Git in source and build output.

## 2026-12-23 · Frame-synced Lab slider

- Refined the Lab index in `site/lab.html`, `site/lab-slider.js`, and `site/lab-slider.css`. A single position drives the artwork, title, and three-digit index on the same animation frame. Pointer drag, touch swipe, wheel input, arrow keys and step buttons share the same bounds and snap state. Reduced motion steps immediately. Dragging suppresses the following click.
- The 26 slots include four interactive demos and 22 visual studies. Demo cards link directly to their existing project pages, and visual studies open in the existing keyboard-accessible media dialog. The full collection remains linked through `visual-exploration.html`. The centered nav and theme toggle retain their existing markup.
- The settled Procedural Growth Organism card loops the muted `procedural-growth-organism-preview.mp4` with a still fallback. The original `Procedural Growth Organism.mov` remains a source asset. All 26 protected files under `site/lab/` match Git in source and deployment output.
- Build, static packaging, lint, and diff checks passed. Local Chromium passed desktop and mobile in both themes with zero console or request errors on the Lab index. Verified fast drags, pause halfway, vertical and horizontal wheel input, touch swipes, reduced motion, keyboard stepping, and all 26 click targets. The four standalone destinations returned HTTP 200.

## 2026-12-23 · Focused UI Skills audit

- Ran `npx ui-skills start` and `npx ui-skills list` in a temporary directory. Loaded Baseline UI, Fixing Accessibility, and Fixing Motion Performance. Applied the static-site guidance on shared tokens, focus parity, low-cost opacity transitions, and reduced motion.
- `site/case-editorial.css` uses the existing muted text token for stronger section-label contrast. Interactive media captions reveal on hover or keyboard focus with stable spacing. Touch layouts keep captions visible, and reduced motion removes the fade.
- `site/main.js` gives keyboard users the same delayed, muted preview as pointer users. Leaving the card pauses the clip once neither pointer nor keyboard is on it. Touch and reduced-motion users keep the still. The original MOV remains a source asset. Home and Work lazy-load the browser-ready MP4.
- Reviewed the viewport lock, one-shot opener/build/replay, dock easing, avatar tooltip, borderless Work filters, About prose, and résumé. The Three.js scene uses a responsive zoom floor, stops rendering when the page is hidden, and disposes its controls, frame loop, and renderer on navigation. The existing About dates edit was present before this audit.
- Build, static packaging, lint, and diff checks passed. The source MOV, two covers, six island textures, and published MP4 match their exact filenames. All 26 standalone Lab files match HEAD byte-for-byte in source and build output.
- Served the Vercel-shaped output with `npx serve site/dist`. Chromium passed at 1280 × 840 and 390 × 844 in both themes with zero console errors or HTTP failures on the tested routes. Checked the dock, text contrast, case-study hover/focus captions and image dialog, Work filters and likes, mouse/keyboard hover video, touch stills, résumé cat, and Lab index. The mid-build test also passed orbit, zoom floor, island selection, camera hand-off, and R replay.
- Performance follow-up. The scene bundle is about 246 KB gzipped and starts loading during the opener. Measure the opener-to-island handoff on a low-end phone before changing that preload. The deployment output is about 338 MB on disk in logical file sizes, including the archive. The optional Still Here wallet endpoint remains a known external dependency outside this audit.

## 2026-12-21 · Main release commit

- Prepared the verified Vercel release for `main` using the audited file set below. The commit excludes the local source MOVs, scratch JPEGs, and extracted case study drafts. Added a narrow Git whitespace exception for the generated Three.js bundle to preserve its upstream shader text. All 26 standalone Lab files remain unchanged.

## 2026-12-21 · Final Vercel pre-push verification

- Tested an isolated candidate from the existing tracked changes, seven new top-level site scripts/styles, `src/archipelago/`, and the six new runtime assets `assets/cat sprite.png`, `assets/home-opening-maple.png`, `assets/filmmaking-set.jpg`, `assets/kiwi-ui.png`, `assets/koolio-ui.png`, and `assets/uts-mark.png`. Include those new paths with the reviewed tracked changes. The candidate excluded the local MOVs, four scratch JPEGs, and `extracted-case-studies/`. The eight pending tracked image deletions leave no unresolved published references. No Git paths were staged, committed, or pushed during verification.
- Password/token/private-key patterns and absolute local-file path checks on 1,394 tracked and non-ignored working files returned no matches. The Git index had no tracked ignore files, `.DS_Store`, or `.env` files. All 26 standalone Lab files match HEAD in source and published output.
- Build, lint, supplemental script syntax and diff checks passed. Scanned 3,265 HTML/CSS/JS references for exact-case local targets. A Vercel-shaped local Chromium/HTTP run verified Home, Mini-Island, About, Work, all four case studies, Résumé, Lab and Experimentation. The four standalone demo routes and archive returned HTTP 200, and a nested missing URL served the branded 404 with working root links and HTTP 404. The only unresolved local endpoint is Still Here’s optional `POST /api/wallet-pass`, which has no static backend.
- Verified both encoded case-study cover paths and all six Mini-Island texture paths. `Procedural Growth Organism.mov` has the exact expected local source filename. The build excludes MOV source files and serves `procedural-growth-organism-preview.mp4`, which passed an HTTP 206 range request. The release contains 1,245 files, totaling 334.5 MB, with a largest file of 20.7 MB.
- Vercel needs Root Directory `site` and access to files outside it for `assets/`, `site-framer/`, and `public/float/media/`. Keep **Include source files outside of the Root Directory in the Build Step** enabled. Git deployments use the checked-in scene bundle, `node build-static.mjs`, and `dist`. Vercel project settings, deployment, and the GoDaddy DNS records shown in Vercel Domains still need verification on the live project.

## 2026-12-21 · About dates removed

- Removed the calendar years from the About prose in `site/about.html` and retained the education and work details. Verified the generated About page matches the source. Static packaging, lint, and diff checks passed. The standalone Lab files remain unchanged.

## 2026-12-21 · About sans typography and wider jumper offset

- Updated `site/about-story.css` and its reference in `site/about.html`. All About content uses the shared Geist sans stack, keeping the titleless 55ch prose at 1.95 line height. The desktop grid allows a 64 px gap between the jumpers and prose, with a wider centered frame to preserve page margins. Small screens keep the existing horizontal jump strip.
- Verified computed font, width, spacing, active-section tracking, sticky-header clearance, and responsive collapse in both themes at desktop and mobile widths in Chromium. Build, packaging, lint, and diff checks passed with zero console or request errors. All 26 standalone Lab files match HEAD in source and build.

## 2026-12-21 · Avatar Home link and airier About prose

- Updated the shared header templates in `site/index.html`, `site/about.html`, `site/work.html`, `site/visual-exploration.html`, `site/resume.html`, the four case studies, Experimentation, and 404, plus `site/style.css`. The avatar links Home and reveals Design Engineer only on pointer hover or visible keyboard focus, without affecting dock width. The centered text tabs read Work, Lab, About, Résumé. The homepage’s animated preview uses the same labels and the theme control remains separate.
- Removed visible section headings from `site/about.html` and adjusted `site/about-story.css` for 55ch Geist Mono prose and 1.95 line height, with more space between paragraphs. The text and dates remain intact. The separate chapter jumpers still link to the corresponding paragraphs and track the active section.
- Verified hover and keyboard reveal, stable dock geometry, the avatar Home link and animated About handoff, both themes, and mobile jumpers in Chromium. Build, static packaging, lint, and diff checks passed with zero console or request errors. All 26 standalone Lab files match HEAD in source and build.

## 2026-12-21 · Borderless pills and softer docking motion

- Updated `site/portfolio-ui.css`, `site/style.css`, `site/work-cards.css`, and `site/home-archipelago.css`. Work category tabs and shared navigation sit on a transparent, borderless base with a theme-aware active tint. Portrait and like pills, theme and close controls, and menu items use shared 14 px or full-pill corner tokens. Keyboard focus rings remain visible.
- Updated `site/main.js` and `site/home-archipelago.js`. Work tabs and active routes use the same ease-out indicator slide. The cross-page glide uses the shared CSS ease-out, and Home uses GSAP ease-outs for collapse, rise, and elongation. Reduced motion bypasses animated movement.
- Verified Work filters and likes, active nav styling on Lab, About, Résumé, and Koolio, the Home collapse and return glide, both themes, keyboard focus, and mobile reduced motion in Chromium. Build, static packaging, lint, and diff checks passed with zero browser console or request errors. All 26 standalone Lab files match HEAD in source and build.

## 2026-12-21 · About type parity and case-study covers

- Updated `site/about.html`, `site/about-story.css`, and `site/about-story.js`. About uses the résumé’s shared body and heading styles while preserving the prose and dates. Added a sticky six-link section index with active tracking and a measured offset for the dock and mobile jump strip.
- Moved each existing lead figure directly below its title in `site/koolio-case-study.html`, `site/kiwi-case-study.html`, `site/manthan-case-study.html`, and `site/tipsy-tiger.html`. Updated `site/case-editorial.css` for natural-ratio hero framing and `site/main.js` to preserve image zoom in the new position. All four original asset names and capitalizations resolve in the static build.
- Verified identical computed family, size, weight, letter spacing, and line height for matching résumé and About roles. Tested all section jumps and active states, mobile and reduced motion, all four title-to-cover placements and image zoom, and both themes in Chromium. Build, packaging, lint, and diff checks passed with zero console or request errors. All 26 standalone Lab files match HEAD in source and build.

## 2026-12-21 · Centered Profile dock and click choreography

- Updated `site/index.html`, `site/main.js`, `site/home-archipelago.js`, and `site/home-archipelago.css`. The homepage Profile click locks interaction, retracts the thumbnails, and shrinks the label to Soham. The compact pill glides up as the hero moves slightly, then expands into the centered header before navigation. About uses the settled session handoff. Reduced motion follows the link immediately.
- Updated `site/style.css` and the About, Work, Visual Exploration (Lab), Résumé, four case study, Experimentation, and 404 header templates. The unified top pill contains Profile with the Design Engineer subtitle, Work, Lab, and Résumé. Its avatar links to Home, and the theme control stays separate in the top-right.
- Recorded the three beats and interaction lock in Chromium. Verified settled About navigation, centered active tabs, dark mode, reduced-motion mobile, and zero console or request errors. Build, static packaging, lint, and diff checks passed. All 26 standalone Lab files match HEAD in source and build.

## 2026-12-21 · Mini-Island input during construction

- Updated `site/home-archipelago.css` and `site/home-archipelago.js` so the canvas accepts pointer and keyboard input as soon as the opener fades. Users can orbit, zoom on hover, and select islands once their shore emerges, while the build clock and actor animations continue. R works during construction and after settling.
- Updated `src/archipelago/config/camera.ts` and `src/archipelago/embed/mountArchipelago.ts`, then regenerated `site/archipelago-scene.js`. Manual input permanently cancels the current chapter glide, the next explicit selection can start a new glide, and resize preserves the glide’s zoom scale. Kept the overview zoom floor, browser zoom shortcuts, and reduced-motion behavior.
- Verified actual mid-build orbit, hover zoom, a Filmmaking raycast/selection, glide cancellation, unchanged camera pose on settle, and R replay in local desktop Chromium. Also checked the mobile reduced-motion path. Build, packaging, lint, and diff checks passed with zero console or request errors. All 26 standalone Lab files match HEAD in source and build.

## 2026-12-21 · Plain-prose About

- Simplified `site/about.html` and `site/about-story.css` to an unadorned Geist Mono reading column. The introduction and five curiosity paragraphs keep their original narrative, with selected résumé dates folded into the prose. Removed displayed headings, the chapter rail and numbered labels, links, footer, media, captions, and content dividers. Removed the unused `site/about-story.js`. The shared header and theme toggle remain in place.
- Verified six paragraphs and no links, media, rules, or display fonts in the About content, plus the shared header, both themes, and reduced motion at desktop and mobile widths in Chromium. Build, static packaging, lint, and diff checks passed with zero browser console or request errors. All 26 standalone Lab files match HEAD in source and build.

## 2026-12-21 · Editorial About timeline

- Rebuilt `site/about.html` around the full five-part curiosity story and its original photo, artwork, and motion previews. Updated `site/about-story.css` and `site/about-story.js` with the résumé’s three-column cadence, Instrument Serif headings, Geist Mono body text, hairlines, and right-aligned résumé dates. Photography remains undated. The shared dock and theme control are intact, with a compact social footer.
- Added a sticky numbered chapter rail on desktop and a horizontally scrollable chapter strip on mobile. Native anchors handle direct links and reduced motion, while scroll position updates the current chapter.
- Verified all five anchor jumps, active chapter tracking, direct links, year alignment, both themes, reduced motion, and video playback in the local Chromium preview at 1440 and 390 px. Build, static packaging, lint, script syntax, and diff checks passed with zero browser console or request errors. All 26 standalone Lab files match HEAD in source and build.

## 2026-12-21 · One-shot landing choreography

- Updated `site/index.html`, `site/home-archipelago.css`, and `site/home-archipelago.js`. The maple, two Instrument Serif lines, and mono signature enter with a slower stagger and hold at rest. One downward wheel tick, swipe, keyboard trigger, or Explore activation starts a smooth fade. Subsequent gestures have no effect on the timeline.
- Updated `src/archipelago/embed/mountArchipelago.ts`, `src/archipelago/effects/buildTimeline.ts`, and `src/archipelago/scene/ArchipelagoScene.ts`, and regenerated `site/archipelago-scene.js`. The renderer warms during the opener and starts its clock after the fade. Clouds and islands keep moving without further input. Once the map settles, a GSAP timeline brings in the compact pill, holds briefly, and expands the strip. R replays the build without replaying the opener or retracting the dock. Cross-page docking still runs independently and reduced motion skips the motion.
- Verified a single 12 px wheel tick in Chromium, the compact hold and full elongation, repeated wheel input, R replay, About return, mobile reduced motion, and the WebGL fallback. Zero browser console or request errors. Build, static packaging, lint, and diff checks passed. All 26 standalone Lab files match HEAD in source and build.

## 2026-12-21 · Scroll-scrubbed landing and expanding dock

- Updated `site/index.html`, `site/home-archipelago.js`, and `site/home-archipelago.css`. Home stays viewport-locked while wheel, swipe, or keyboard input scrubs a reversible sequence. The maple and quote fade, clouds move outward, islands build to the current position, and the compact Soham Mundhe pill appears before expanding to show the project tiles. Explore and reduced motion can advance the full sequence. Project links and the About destination remain native links.
- Updated `src/archipelago/effects/buildTimeline.ts`, `src/archipelago/scene/ArchipelagoScene.ts`, and `src/archipelago/world/clouds.ts`, and rebuilt `site/archipelago-scene.js`. The initial build accepts scroll progress, while R replays construction on its own clock and keeps the existing camera framing and limits.
- Updated `site/main.js` so the shared dock interpolates its source and destination widths while moving between the bottom of Home and the subpage header. Return navigation restores the expanded dock. Reduced motion skips the glide.
- Verified desktop and mobile Chromium previews, partial build hold, backwards scrubbing, compact-to-expanded width, R replay, About/case study/Lab links and the return glide, with zero console or request errors. Build, static packaging, lint, and diff checks passed. All 26 standalone Lab files match HEAD in source and build.

## 2026-12-21 · One-viewport home and shared navigation dock

- Updated `site/index.html`, `site/home-archipelago.css`, and `site/home-archipelago.js`. The homepage fits within 100dvh and the project strip stays at the bottom. The opener reads “Go by the looks” / “I make them say a lot.” Wheel-down, swipe-up, keyboard or the Explore control reveal the island without scrolling the document. Removed the top-left identity and Chapters launcher. Island selection can still open a detail drawer, and the theme control stays top-right.
- Updated `site/main.js`, `site/style.css`, and the top-level portfolio headers to use a shared navigation dock. Home shows the portrait pill and thumbnails and includes Work in the pill menu. The subpage dock uses the existing navigation links and active states. The full dock glides between bottom and top across standard and clean URLs, without blur. Reduced motion skips the animation.
- Verified the 1280 × 800 desktop and 390 × 844 mobile previews in Chromium. The homepage had zero vertical scroll, Home ↔ Work/Lab/Résumé animated in both directions, and reduced motion switched immediately. No browser console or request errors. Build, static packaging, lint, and diff checks passed. All 26 standalone Lab files match HEAD in source and build.

## 2026-12-21 · Three-stage homepage

- Updated `site/index.html`, `site/home-archipelago.css`, and `site/home-archipelago.js`. Restored the larger interactive Pixel Play maple above the scroll-held quote, using the existing still for reduced motion and loading. The opener, Mini-Island, and the eight-thumbnail strip are the three visible stages. Removed Selected Work, About, and Contact sections from the landing page while retaining navigation in the strip.
- Collapsed the Chapters control by default and reserved separate canvas and drawer space on desktop and mobile. Limited zoom-out to the overview and progressively limited camera panning near that floor. Feathered the ocean rim and canvas edges to the same paper color. The pixel pass uses integer grid samples from the device-pixel-sized render target.
- Updated `src/archipelago/config/camera.ts`, `src/archipelago/effects/pixelPass.ts`, and `src/archipelago/engine/render/shaders/composite.ts`, and regenerated `site/archipelago-scene.js`. Build, static packaging, lint, and diff checks passed. Verified the local Chromium preview at 1440 and 390 px, including tree interaction, scroll reveal, drawer/strip clearance, captured ocean edges, DPR 1 and 2 buffer sizing, repeated zoom-out, and reduced motion. Zero browser errors or failed requests. All 26 standalone Lab files match HEAD in source and build.

## 2026-12-21 · Scroll-held homepage opener

- Updated `site/index.html`, `site/home-archipelago.css`, and `site/home-archipelago.js`. The smaller two-line Instrument Serif quote and mono signature sit below the original Pixel Play maple, exported as the transparent `assets/home-opening-maple.png`. The bitmap preserves the original artwork with a lightweight, still pose.
- Removed the timed dismissal. The opener stays visible until native page scroll or activation of the Scroll to explore control. A short sticky runway keeps the stage in view while the lockup fades into Mini-Island. Reduced motion keeps the same scroll trigger and removes the entrance and exit motion. The existing project strip remains directly below the stage.
- Verified the desktop light and mobile dark previews in Chromium, including the idle hold beyond the old timer, graphic proportions, scroll release, reduced motion, Mini-Island readiness, and eight project tiles. No browser console or request errors. Build, static packaging, lint, and diff checks passed. All 26 standalone Lab files match the tracked originals in source and build.

## 2026-12-21 · Project strip below Mini-Island

- Restored the single horizontal strip immediately below the homepage hero in `site/index.html` and `site/home-archipelago.css`. The Soham Mundhe portrait pill, hairline divider, and eight rounded tiles share one row. The strip is centered on desktop and the tiles scroll horizontally next to the fixed pill on narrow screens. The pill keeps its About destination and hover menu, which now includes Lab.
- Reused the existing project links, title reveals, hover videos, lift, and scroll handlers. Selected Work, About, and Contact remain below the strip.
- Verified the local Chromium build in both themes, the thumbnail order and alignment, portrait dropdown, video start and pause, project navigation, mobile scrolling, and reduced motion. Build, static packaging, lint, and diff checks passed with zero browser console or request errors. All 26 standalone Lab files match the tracked originals in source and build.

## 2026-12-21 · Homepage Mini-Island archipelago

- Replaced the homepage tree with a full-bleed paper stage. The Instrument Serif quote and tiny mono signature animate in and fade over the start of the archipelago build. Skip and reduced-motion entry are available. The four-island scene keeps its ocean, taxis, boats, clouds, Sydney dolphins, and R construction replay. Enabled Mini-Island’s zoom-aware pixel pass. The initial overview retains the upstream framing on desktop and mobile.
- The identity and toggleable chapter controls appear after construction. Explicit chapter selection glides the camera and opens the role, timeframe, summary, and related link. Overview and drawer dismissal return to the map. The Work, Lab, Résumé, and Profile menu sits below the hero, followed by semantic Selected Work, About, and Contact sections. The scene pauses offscreen after construction, disposes on pagehide, remounts from browser history, and falls back to paper and text if WebGL or the scene fails.
- Updated `site/index.html`, `package.json`, and `package-lock.json`. Added `site/home-archipelago.css`, `site/home-archipelago.js`, and the generated `site/archipelago-scene.js`. Vendored the licensed scene from Mini-Island at `a8592f5252c6af88fc0dc67a111b1689eada49f9` under `src/archipelago/`. Use `npm run build:archipelago` to regenerate the approximately 821 KiB module. Its Three.js version is isolated from Float's existing dependency. The Vercel build copies the checked-in module and installs no dependencies.
- Added the four upstream assets `assets/uts-mark.png`, `assets/kiwi-ui.png`, `assets/koolio-ui.png`, and `assets/filmmaking-set.jpg`. Reused the byte-identical `assets/manthan-case-study-02.svg` and `assets/tipsy-tiger-13.jpg`. All six inputs match the upstream files and the production output, including exact case. Preview with `node site/build-static.mjs` followed by `npx serve site/dist` so the asset URLs match Vercel’s root layout.
- Verified Chromium desktop and 390 px mobile framing, intro and skip, all four chapter controls, drawer dismissal and camera reset, pixel-pass zoom, replay, resource disposal/remount, reduced motion, and fallback without WebGL. The live build made no failed requests and logged no console errors. TypeScript, build, static packaging, lint, and 13 upstream scene checks passed. All 26 standalone Lab files match the tracked originals in source and build.

## 2026-12-21 · Résumé pixel cat

- Added a 36 × 32 px canvas on the divider beside Soham Mundhe in `site/resume.html`, with scoped `site/resume-cat.css` and `site/resume-cat.js`. It uses the existing transparency in `assets/cat sprite.png` and samples each pose with a common foot baseline. The cat walks the available rule at 140 ms per frame, sits, crouches and curls up, then wakes and walks back. Reduced motion shows the first frame and hidden tabs pause the loop.
- Verified grounded pixels and transparent edges in the local Chromium preview, including desktop dark mode, mobile light and dark, all eight poses, the nap hold, the return pass, and the reduced-motion freeze. Zero console or request errors. Build, static packaging, lint, and the new script syntax checks passed. All 26 standalone Lab files match the tracked originals in source and build.

## 2026-12-20 · Work card spacing

- Updated `site/work-cards.css` with symmetrical 16–24 px outer padding and a 12–18 px internal gap. The wide feature slots receive up to 24 px, narrower slots use 16–20 px, and mobile uses 16 px. Images now set their frame height at their native ratios, so Kiwi and the other covers have no extra space inside the frame. The media, title, description, and like pill share a left edge. The stagger, borderless hover tint, filters, and GSAP likes remain in place.
- Measured every card in Chromium at 390, 768, 1440, and 1600 px in both themes, including Koolio, Kiwi, Procedural Growth Organism, and Field Station. Equal insets, all category filters, like persistence, keyboard focus, and reduced motion passed with zero console or request errors. Build, static packaging, lint, and diff checks passed. All 26 standalone Lab files match the tracked originals in source and build.

## 2026-12-20 · Borderless Work cards

- Updated `site/work-cards.css` so cards and their media wells are transparent and borderless at rest. Kept the rounded padding and uncropped media, with a soft darkening in light mode and a faint lifted tint in dark mode on pointer hover or keyboard focus. The keyboard focus ring stays visible and the surface changes immediately with reduced motion.
- Verified both themes in the local Chromium preview, including the Field Station media edge, keyboard focus, desktop and mobile layout, centered filters, and GSAP heart animation and persistence. Zero console or request errors. Build, static packaging, lint, and diff checks passed. All 26 standalone Lab files match the tracked originals in source and build.

## 2026-12-20 · Staggered Work index

- Replaced the uniform Work grid with repeating wide/narrow and inset/wide editorial pairings inspired by Visual Exploration. Desktop uses varied card widths, media ratios, corner radii, vertical offsets, and generous gaps. At 680px and below, cards stack in one column. The centered tabs, uncropped media, project titles, short descriptions, and preview links stay in place.
- Filters reassign slots based on the visible cards. Cards that stay on-screen glide to their new positions, while returning cards fade in. Rapid filter changes cancel superseded motion and reduced motion updates the layout immediately. Likes still animate with GSAP and persist per browser. The button now stops click propagation.
- Updated `site/work-cards.css`, `site/main.js`, `site/work-likes.js`, and `site/work.html`. Verified all four filters at 1440 × 900 and 390 × 844 in the local `serve` preview, including filter motion, likes, reduced motion, project preview dismissal, hover video, and no console or request errors. Build, static packaging, lint, and diff checks passed. All 26 standalone Lab files match the tracked originals in the source and build.

## 2026-12-20 · Work index cards and likes

- Centered All, Product, Brand, and Interactive directly below the shared header. Removed the visible Work heading, project count, divider, and grid/list switch. Filter results are still announced to screen readers.
- Rebuilt all eight cards with a rounded media frame that preserves image and video proportions, a slash-prefixed title, and a short description. Each project link still opens its existing preview, and the Procedural Growth Organism hover video still plays and pauses on hover.
- Added independent GSAP heart buttons. They fill red on like, show a local 0 or 1 count, and remember reactions in the visitor’s browser. Buttons work for the current visit if storage is blocked and switch instantly under reduced motion.
- Changed `site/work.html` and `site/main.js`, and added `site/work-cards.css` and `site/work-likes.js`. Verified the deployment-shaped local preview with `serve` in Chromium at desktop and mobile widths, including all four filters, all eight covers, hover video, like animation, persistence, storage fallback, dark mode, reduced motion, and modal keyboard dismissal and focus return. Zero console or request errors. Build, static packaging, lint, new-script syntax, and diff checks passed. The 26 standalone Lab files match the tracked originals.

## 2026-12-20 · About moodboard canvas

- Rebuilt About as a flat, pannable moodboard centered on the black-and-white `assets/about-04.jpeg` portrait. The board restores the distinct archive photos and both motion studies, with draggable story notes, photos, and hand-drawn SVG callouts. The paper grid uses 30% opacity in both themes. Zoom controls, touch pinch, keyboard movement, photo tooltips, and Reset layout are available. Reset restores each piece’s position, stacking order, and the camera. Reduced motion displays the handwriting immediately and resets without tweening.
- Updated `site/about.html`, `site/about-story.css`, `site/about-story.js`, and `site/build-static.mjs`. The Vercel build now copies the existing Float media directory for the moodboard. The photos and sketches still use the existing project assets.
- Verified the deployment-shaped local preview in Chromium at desktop and mobile widths. Tested panning, wheel scrolling, pinch zoom, keyboard movement, dragging photos, notes and annotations, photo tooltips, both themes, stroke animation, and reset. All About media returned HTTP 200, and the browser reported no page exceptions or failed local requests. The static build, lint, and diff checks passed. All 26 standalone Lab files match byte for byte.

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
