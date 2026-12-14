# Portfolio status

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
