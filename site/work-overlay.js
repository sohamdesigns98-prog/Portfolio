const caseOverlay = document.querySelector('.case-overlay');

if (typeof caseOverlay?.showModal === 'function') {
  const projectHash = '#project/';
  const historyKey = 'workCaseStudy';
  const page = document.documentElement;
  const sheet = caseOverlay.querySelector('.case-overlay-sheet');
  const closeButton = caseOverlay.querySelector('.case-overlay-close');
  const hero = caseOverlay.querySelector('.case-overlay-hero');
  const title = caseOverlay.querySelector('#case-overlay-title');
  const kicker = caseOverlay.querySelector('.case-overlay-kicker');
  const subheading = caseOverlay.querySelector('.case-overlay-subheading');
  const summary = caseOverlay.querySelector('.case-overlay-summary');
  const details = caseOverlay.querySelector('.case-overlay-details');
  const status = caseOverlay.querySelector('.case-overlay-status');
  const story = caseOverlay.querySelector('.case-overlay-story');
  const fullStudy = caseOverlay.querySelector('.case-overlay-full');
  const nextLink = caseOverlay.querySelector('.case-overlay-next');
  const workHeading = document.querySelector('#selected-work-title');
  const cards = [...document.querySelectorAll('.work-projects [data-case-study]')];
  const projects = new Map(cards.map(card => [card.dataset.caseStudy, card]));
  const projectPaths = new Map(cards.map(card => [new URL(card.href).pathname, card]));
  const studies = new Map();

  let displayedProject = null;
  let nextProject = null;
  let opener = null;
  let previousScroll;
  let closeRequested = false;
  let transition = 0;
  let studyRequest;

  function projectFromLocation() {
    if (!location.hash.startsWith(projectHash)) return null;
    return projects.get(location.hash.slice(projectHash.length)) ?? null;
  }

  function projectUrl(card) {
    const url = new URL(location.href);
    url.hash = card ? projectHash + card.dataset.caseStudy : '';
    return url;
  }

  function lockPage() {
    previousScroll = { left: window.scrollX, top: window.scrollY };
    page.style.setProperty('--case-overlay-top', `-${previousScroll.top}px`);
    page.style.setProperty('--case-overlay-scrollbar', `${window.innerWidth - page.clientWidth}px`);
    page.classList.add('case-overlay-active');
  }

  function unlockPage() {
    page.classList.remove('case-overlay-active');
    page.style.removeProperty('--case-overlay-top');
    page.style.removeProperty('--case-overlay-scrollbar');
    const focusTarget = opener?.getClientRects().length ? opener : workHeading;
    opener = null;
    focusTarget.focus({ preventScroll: true });
    window.scrollTo({ ...previousScroll, behavior: 'instant' });
  }

  function showHero(image) {
    image = image.cloneNode();
    image.loading = 'eager';
    image.removeAttribute('fetchpriority');
    hero.replaceChildren(image);
  }

  function populate(card) {
    hero.dataset.project = card.dataset.caseStudy;
    hero.toggleAttribute('data-full-study', card.hasAttribute('data-full-case-study'));
    showHero(card.querySelector('.project-image img'));

    title.textContent = card.querySelector('h2').textContent;
    kicker.hidden = true;
    subheading.hidden = true;
    summary.textContent = card.querySelector('.sr-only').textContent;
    details.replaceChildren();
    status.hidden = true;
    status.textContent = '';
    story.removeAttribute('aria-busy');
    story.replaceChildren();
    const compactStudy = document.getElementById(`case-overlay-${card.dataset.caseStudy}`);
    if (compactStudy) story.append(compactStudy.content.cloneNode(true));
    fullStudy.href = card.href;
    fullStudy.firstElementChild.textContent = card.dataset.caseAction ?? 'Open standalone case study';
    nextProject = cards[(cards.indexOf(card) + 1) % cards.length];
    nextLink.href = projectUrl(nextProject);
    nextLink.querySelector('strong').textContent = nextProject.querySelector('h2').textContent;
    sheet.scrollTop = 0;
  }

  async function getStudy(card, signal) {
    if (studies.has(card.href)) return studies.get(card.href);
    const response = await fetch(card.href, { mode: 'same-origin', cache: 'no-cache', signal });
    if (!response.ok) throw new Error('Case study unavailable');

    // Parse the local static document inertly. Mount only the editorial article.
    const source = document.createElement('template');
    source.innerHTML = await response.text();
    const heading = source.content.querySelector('.case-heading');
    const article = source.content.querySelector('.case-body');
    if (!heading || !article?.querySelector('.case-section')) throw new Error('Case study markup unavailable');
    const study = { heading, article };
    studies.set(card.href, study);
    return study;
  }

  function mountStudy(study, card) {
    const article = study.article.cloneNode(true);
    const leadImage = article.querySelector('#overview img');
    if (leadImage) showHero(leadImage);

    kicker.textContent = study.heading.querySelector('.eyebrow')?.textContent ?? '';
    subheading.textContent = study.heading.querySelector('h1')?.textContent ?? '';
    summary.textContent = study.heading.querySelector('.page-subtitle')?.textContent ?? summary.textContent;
    kicker.hidden = !kicker.textContent;
    subheading.hidden = !subheading.textContent;

    const metadata = article.querySelector('.project-meta') ?? document.createElement('dl');
    metadata.className = 'case-overlay-meta';
    const externalLink = article.querySelector('#links a[href^="https:"]');
    if (externalLink) {
      const field = document.createElement('div');
      const label = document.createElement('dt');
      const value = document.createElement('dd');
      label.textContent = 'External link';
      value.append(externalLink.cloneNode(true));
      field.append(label, value);
      metadata.append(field);
    }
    if (metadata.children.length) details.append(metadata);

    // Preserve the source headings and their IDs in the dialog's heading hierarchy.
    article.querySelectorAll('h2, h3').forEach(heading => {
      const headingLevel = document.createElement(heading.localName === 'h2' ? 'h3' : 'h4');
      for (const { name, value } of heading.attributes) headingLevel.setAttribute(name, value);
      headingLevel.append(...heading.childNodes);
      heading.replaceWith(headingLevel);
    });
    article.querySelectorAll('img').forEach(image => {
      image.loading = 'lazy';
      image.decoding = 'async';
      image.removeAttribute('fetchpriority');
    });
    article.querySelectorAll('video').forEach(video => { video.preload = 'none'; });
    article.querySelectorAll('.diagram-scroll').forEach(diagram => {
      diagram.tabIndex = 0;
      diagram.setAttribute('role', 'region');
      diagram.setAttribute('aria-label', diagram.closest('figure')?.querySelector('figcaption')?.textContent.trim() || 'Scrollable project diagram');
    });
    article.querySelectorAll('#links a[href]').forEach(link => {
      const url = new URL(link.getAttribute('href'), card.href);
      if (url.origin !== location.origin) return;
      const linkedCard = projectPaths.get(url.pathname);
      if (linkedCard) {
        link.dataset.overlayProject = linkedCard.dataset.caseStudy;
        link.href = projectUrl(linkedCard);
      } else if (url.pathname === location.pathname) {
        link.dataset.overlayClose = '';
      }
    });
    article.classList.add('case-overlay-article');
    story.append(article);
  }

  async function populateFullStudy(card, currentTransition) {
    if (location.protocol === 'file:') {
      status.textContent = 'Use the local HTTP preview to read the full study in the modal, or open the standalone study below.';
      status.hidden = false;
      return;
    }
    const request = new AbortController();
    studyRequest = request;
    story.setAttribute('aria-busy', 'true');
    status.textContent = 'Loading case study…';
    status.hidden = false;
    try {
      const study = await getStudy(card, request.signal);
      if (currentTransition !== transition) return;
      mountStudy(study, card);
      status.hidden = true;
    } catch {
      if (currentTransition !== transition) return;
      status.textContent = 'The full case study could not load here. Open the standalone case study below.';
    } finally {
      if (currentTransition === transition) {
        story.removeAttribute('aria-busy');
        studyRequest = null;
      }
    }
  }

  async function syncOverlay() {
    const project = projectFromLocation();
    if (project === displayedProject) return;
    displayedProject = project;
    const currentTransition = ++transition;
    closeRequested = false;
    studyRequest?.abort();
    studyRequest = null;
    story.querySelectorAll('video').forEach(video => video.pause());

    if (project) {
      populate(project);
      if (!caseOverlay.open) {
        opener = projects.get(history.state?.[historyKey]) ?? null;
        lockPage();
        caseOverlay.showModal();
        // Resolve the initial style before starting the entrance transition.
        sheet.getBoundingClientRect();
      }
      caseOverlay.classList.add('is-visible');
      closeButton.focus({ preventScroll: true });
      if (project.hasAttribute('data-full-case-study')) populateFullStudy(project, currentTransition);
      return;
    }

    caseOverlay.classList.remove('is-visible');
    await Promise.allSettled(sheet.getAnimations().map(animation => animation.finished));
    if (currentTransition !== transition) return;
    caseOverlay.close();
    unlockPage();
  }

  function requestClose() {
    if (closeRequested || !displayedProject) return;
    closeRequested = true;
    if (history.state?.[historyKey]) {
      history.back();
    } else {
      history.replaceState(history.state, '', projectUrl(null));
      syncOverlay();
    }
  }

  function isPlainClick(event) {
    return !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  }

  cards.forEach(card => {
    card.setAttribute('aria-haspopup', 'dialog');
    card.addEventListener('click', event => {
      if (!isPlainClick(event)) return;
      history.pushState({ ...history.state, [historyKey]: card.dataset.caseStudy }, '', projectUrl(card));
      event.preventDefault();
      syncOverlay();
    });
  });

  function switchProject(card) {
    history.replaceState(history.state, '', projectUrl(card));
    syncOverlay();
    title.focus({ preventScroll: true });
  }

  nextLink.addEventListener('click', event => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    switchProject(nextProject);
  });
  story.addEventListener('click', event => {
    const link = event.target.closest('a[data-overlay-project], a[data-overlay-close]');
    if (!link || !isPlainClick(event)) return;
    event.preventDefault();
    if (link.hasAttribute('data-overlay-close')) requestClose();
    else switchProject(projects.get(link.dataset.overlayProject));
  });
  closeButton.addEventListener('click', requestClose);
  caseOverlay.addEventListener('cancel', event => {
    event.preventDefault();
    requestClose();
  });
  let pressedBackdrop = false;
  caseOverlay.addEventListener('pointerdown', event => {
    pressedBackdrop = event.target === caseOverlay;
  });
  caseOverlay.addEventListener('click', event => {
    if (pressedBackdrop && event.target === caseOverlay) requestClose();
    pressedBackdrop = false;
  });
  caseOverlay.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = [...sheet.querySelectorAll('a[href], button:not([disabled]), video[controls], [tabindex="0"]')];
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener('popstate', syncOverlay);
  window.addEventListener('hashchange', syncOverlay);
  if (projectFromLocation() && !history.state?.[historyKey]) {
    // Give shared links a Work entry behind the overlay, so Back closes them too.
    const sharedUrl = location.href;
    history.replaceState(history.state, '', projectUrl(null));
    history.pushState({ ...history.state, [historyKey]: true }, '', sharedUrl);
  }
  syncOverlay();
}
