/*
 * Local hosting adapter for the published Framer export.
 * The original generated files live in assets/. Keep those files together:
 * they contain the original fonts, components, responsive rules and animations.
 * This small adapter only fixes local links and restores image descriptions.
 */
(() => {
  const pages = new Set([
    'index', 'about', 'visual-exploration', 'kiwi-case-study',
    'manthan-case-study', 'tipsy-tiger', 'experimentation'
  ]);
  const originalHosts = new Set([
    'www.nocontextsoham.com', 'nocontextsoham.com',
    'neat-areas-429458.framer.app'
  ]);
  let descriptions = {};

  function localLink(value) {
    if (!value || /^(#|mailto:|tel:|data:)/i.test(value)) return value;
    const url = new URL(value, location.href);
    if (url.origin !== location.origin && !originalHosts.has(url.hostname)) return value;
    let name = url.pathname.replace(/^\/site-framer\/?/, '').replace(/^\/+|\/+$/g, '');
    name = name.replace(/\.html$/, '') || 'index';
    if (!pages.has(name)) return value;
    return `/site-framer/${name}.html${url.search}${url.hash}`;
  }

  function update(element) {
    if (element.matches('a[href]')) {
      const value = element.getAttribute('href');
      const replacement = localLink(value);
      if (value !== replacement) element.setAttribute('href', replacement);
    }
    if (element.matches('img')) {
      const source = new URL(element.currentSrc || element.src, location.href);
      // Framer adds a resize suffix; the first filename part is the original asset ID.
      const id = source.pathname.split('/').pop().split('.')[0];
      if (descriptions[id]) element.alt = descriptions[id];
    }
  }

  function updateTree(element) {
    if (!(element instanceof Element)) return;
    update(element);
    element.querySelectorAll('a[href], img').forEach(update);
  }

  updateTree(document.documentElement);
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') update(record.target);
      else record.addedNodes.forEach(updateTree);
    }
  });
  observer.observe(document.documentElement, {
    subtree: true, childList: true, attributes: true,
    attributeFilter: ['href', 'src', 'srcset']
  });

  fetch('/site-framer/framer-image-descriptions.json')
    .then(response => response.json())
    .then(data => {
      descriptions = data;
      document.querySelectorAll('img').forEach(update);
    })
    .catch(() => { /* Original image text remains available if the map cannot load. */ });
})();
