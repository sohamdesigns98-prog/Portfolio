# Portfolio contributor guide

Read [STATUS.md](STATUS.md) at the start of each task for the latest changes, verification, and open items.

## Stack

The active portfolio is a static site built with HTML, CSS, and vanilla JavaScript. It uses local Geist, Geist Mono, and Instrument Serif fonts. The home hero uses vendored GSAP and the Pixel Play web component. The About page lazily loads a Three.js and GSAP bundle built with esbuild. Veil Colony and Field Station load p5.js from jsDelivr. MiniSynth and Still Here ship as prebuilt browser bundles.

## Repository layout

| Path | Purpose |
| --- | --- |
| `index.html` | Root entry point that redirects to `site/index.html`. |
| `site/` | Active pages for Home, Work, Lab, About, and Résumé, plus four case studies and a separate Experimentation page. The Lab landing page is `visual-exploration.html`. |
| `site/style.css` and `site/main.js` | Shared styles, theme variables, and browser behavior. Headers, footers, and other shared markup live in each page’s HTML. |
| `site/lab/` | Standalone demos for MiniSynth, Still Here, Veil Colony, and Field Station. Veil Colony and Field Station each have a readable `sketch.js`. |
| `assets/` | Media, local fonts and licenses, and vendored libraries used by the active pages. Top-level pages in `site/` reference these via `../assets/`. |
| `src/float/` and `public/float/` | About's Float source, generated browser bundle, and optimized photos and motion loops. |
| `site-framer/` and `site/assets/` | Archived Framer version and its generated dependencies. Keep both paths intact for the Previous version link. |
| `archive/` | Earlier handwritten site, historical handoff and content notes, and a résumé PDF. |

## Preview, build, and lint

Run the preview from the repository root so pages, media, and the archived version resolve together.

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open [the local portfolio](http://127.0.0.1:8765/) or use VS Code Live Server run from the repository root. About uses a classic script for Float. HTTP previews load individual media files. Direct file previews use the bundled `public/float/local-media.js` texture data. After changing Float source, media, or dependencies, rebuild and include the updated browser outputs in `public/float/`.

```sh
npm ci
npm run build
npm run lint
```

The lint command runs Node.js syntax checks on the handwritten portfolio, Float, and Lab scripts.

For affected pages, verify local links and media and check the changed behavior in the browser at mobile and desktop widths. Keep duplicated navigation and footer markup in sync when editing shared UI. When editing Work cards, check the category filters and displayed counts. When editing case-study sections, keep their IDs in sync with the section navigation.

Keep the standalone Lab projects in `site/lab/` untouched. Make portfolio navigation, preview, and styling changes in the surrounding site without changing those project files.

## Handoff after every task

Before marking a task complete, update the root `STATUS.md`, including for documentation-only tasks. Record the date, what changed, which checks ran and their outcomes, and any remaining work or blockers. Keep the current state easy for the next contributor to find.
