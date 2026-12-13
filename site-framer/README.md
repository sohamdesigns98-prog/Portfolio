# Archived Framer version

Open `site-framer/index.html` to view this saved version. Its generated resources are shared from `site/assets/`. The active, minimal portfolio is in `site/`.

---

# Soham’s original Framer portfolio — local version

Open the project folder in VS Code and use Live Server to open `site/index.html`. The project-root `index.html` also redirects there. No package install, build command or Framer account is needed to view the site.

## What is active

The seven HTML pages reproduce the published site at https://www.nocontextsoham.com/. They use its original generated styles, components, fonts, assets and animation runtime. The missing case-study and Experimentation HTML pages were recovered from the published site; the downloaded ZIP supplies the local dependencies.

The original Framer runtime is retained to preserve the motion and interactions. This is a published export, not an editable Framer project. Generated HTML and JavaScript are more complex than the earlier handwritten version. For larger design edits, change the original Framer project and export it again.

- `index.html`: Home.
- `about.html`: About.
- `visual-exploration.html`: Additional projects.
- `kiwi-case-study.html`, `manthan-case-study.html`, `tipsy-tiger.html`: Original case studies.
- `experimentation.html`: Original responsive-design experiment.
- `assets/`: The exported fonts, images, videos and Framer runtime. Keep these folders together.
- `framer-local.js`: A small, commented adapter for local links and image descriptions.
- `framer-image-descriptions.json`: Descriptions recovered from the cleaned-up portfolio.

Internal page routes use `/site/*.html`, matching the established Live Server setup. External links, email links and section anchors keep their original targets. Assets resolve locally without a service worker. The generated pages contain their own styles; the previous `style.css` and `main.js` are not loaded by this version.

## Previous version

The previous plain HTML/CSS/JS version, including the reordered case studies and November image additions, is preserved in `archive/earlier-site/`. Open `archive/earlier-site/index.html` to view it. Its media still uses the project-root `assets/` directory.

The original copy reference is `archive/notes/content/content.md`.

The original responsive behavior is retained, including the home page’s slight horizontal overflow and Kiwi’s fixed-width layout on narrow screens. These match the live reference rather than the responsive cleanup in `archive/earlier-site/`.
