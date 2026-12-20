# Soham’s minimal portfolio

Open the project root in VS Code and start Live Server on `site/index.html`. The root `index.html` redirects there too. Everything is plain HTML, CSS and JavaScript. Local source previews require no build or package install.

## Vercel deployment

1. Import the Git repository and set the project **Root Directory** to `site`. Enable **Include source files outside of the Root Directory in the Build Step** so the build can read shared media and the Framer archive.
2. Use the **Other** preset and the settings from `vercel.json`. The build runs `node build-static.mjs`, publishes `dist`, and needs no package installation.
3. After reviewing the Git diff and deploying a preview, test the homepage, Work, a case study, and an unknown nested URL. The unknown URL should show the branded 404 and return HTTP 404.
4. Add the custom domain in **Settings → Domains** and apply the DNS records shown for that domain.

For a local deployment-shaped preview, run `node site/build-static.mjs` at the repository root, then serve `site/dist` as the web root. The optional Still Here Apple Wallet action requires a pass-signing backend at `POST /api/wallet-pass`.

## Editing

- `style.css` contains all shared styles. Light and dark colours are defined as variables at the top.
- `main.js` adds theme switching, project filters, grid/list views, section tracking and the keyboard-accessible image viewer. Content and links remain available without JavaScript.
- `index.html` is the quiet home line. Project cards live in `work.html`. Update each card’s `data-category` to change its filter group.
- The three case-study pages retain Overview, Problem, Research, Solution, Impact and Links. Keep the section IDs in sync with `.case-nav` links.
- `about.html`, `visual-exploration.html` and `experimentation.html` share the same header, type styles and footer.
- Media paths begin with `../assets/`. Use meaningful `alt` text for images and `<figcaption>` when context helps.
- Geist and Geist Mono are hosted in `assets/fonts/` with their OFL licenses. No external font service is needed.

The visual direction takes cues from tjwhite.space: Geist Mono for navigation and small labels, Geist for body text, quiet colours, generous spacing and restrained motion. The portfolio uses Soham’s own content and artwork.

## Previous versions

- `site-framer/index.html` preserves the previous Framer version. It shares the generated dependencies in `site/assets/`; keep that directory if you want the archive to remain usable.
- `archive/earlier-site/index.html` preserves the earlier handwritten version and edited case-study copy.

The active minimal pages do not load the Framer runtime or p5.js. The original export, import manifests, content reference and assets are retained. `framer-local.js` and its description map are legacy files used by the archive, not the active pages.
