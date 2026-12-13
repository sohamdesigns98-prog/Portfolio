# Editing this portfolio

Open the project root in VS Code and serve `site/index.html` with Live Server. There is no build step.

- `style.css` contains the shared styles. Change the variables at the top to adjust the two themes.
- `main.js` handles the theme, first-visit loader, cursor, scroll reveals and p5 dot grid. Fonts and p5 load from external services; the page uses fallback fonts if those services are unavailable.
- Each case study contains six commented sections: Overview, Problem, Research, Solution, Impact and Links. Keep section IDs in sync with the links in `.case-nav`.
- Keep editable text in the HTML. Use `archive/notes/content/content.md` as the original copy reference, while omitting its repeated desktop/mobile text and exported mock-up UI labels.
- Images and videos live in the lowercase `assets/` directory, one level above `site/`. Paths in the HTML therefore begin with `../assets/`. Keep this spelling when publishing to a case-sensitive host.
- Give each new image a descriptive `alt` attribute. Use `<figure>` and `<figcaption>` when an image needs context. Add `class="full fade"` to reveal individual figures as they enter the viewport.
- Videos have playback controls. Visitors can choose when to play the motion work.

Kiwi's survey figures and reported time saving come from the original project. Manthan and Tipsy Tiger document qualitative outcomes; their source copy does not supply numerical results.

## November 2026 export import

The November 20 downloads were compared by file contents before importing. Matching assets reuse the existing files; missing originals are kept in `assets/imported/`. Four recovered images appear in the About and Visual Exploration pages. Other recovered assets, including mock-up fragments, original social images and an ocean background, are retained for reference.

`content/imports/2026-11-20-export-comparison.json` maps archive filenames and original URLs to local paths. It records the duplicate matches, imported files, public page additions and export limitations. The exported website contains only Home, About and Visual Exploration HTML; its copy introduces no substantial changes to the original content reference. Framer runtime files and generated image sizes were not copied into the plain HTML site.
