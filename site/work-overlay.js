import { previews } from './data/case-studies/work/index.js';
import { bindPreviewDialog, renderPreviewMedia } from './project-preview-dialog.js';

const dialog = document.querySelector('.case-overlay');

if (typeof dialog?.showModal === 'function') {
  const projectHash = '#project/';
  const historyKey = 'workCaseStudy';
  const cards = [...document.querySelectorAll('.work-projects [data-case-study]')];
  const projects = new Map(cards.map(card => [card.dataset.caseStudy, card]));
  const heading = document.querySelector('#selected-work-title');
  const title = dialog.querySelector('#case-overlay-title');
  const role = dialog.querySelector('.case-overlay-role');
  const summary = dialog.querySelector('.case-overlay-summary');
  const media = dialog.querySelector('.case-overlay-media');
  const fullStudy = dialog.querySelector('.case-overlay-full');
  const nextLink = dialog.querySelector('.case-overlay-next');
  const closeButton = dialog.querySelector('.case-overlay-close');
  const previewDialog = bindPreviewDialog(dialog, requestClose);
  let displayedProject = null;
  let nextProject;
  let closeRequested = false;

  function projectFromLocation() {
    if (!location.hash.startsWith(projectHash)) return null;
    const slug = location.hash.slice(projectHash.length);
    return projects.get(slug === 'veil-colony' ? 'procedural-growth-organism' : slug) ?? null;
  }

  function projectUrl(card) {
    const url = new URL(location.href);
    url.hash = card ? projectHash + card.dataset.caseStudy : '';
    return url;
  }

  function syncOverlay() {
    const card = projectFromLocation();
    if (card === displayedProject) return;
    displayedProject = card;
    closeRequested = false;
    if (!card) {
      previewDialog.close();
      return;
    }

    const slug = card.dataset.caseStudy;
    const preview = previews[slug];
    title.textContent = card.querySelector('h2').textContent;
    role.textContent = preview.role;
    summary.textContent = preview.summary;
    fullStudy.href = card.href;
    fullStudy.firstElementChild.textContent = preview.action;
    media.dataset.project = slug;
    renderPreviewMedia(media, preview.media);
    nextProject = cards[(cards.indexOf(card) + 1) % cards.length];
    nextLink.href = projectUrl(nextProject);
    nextLink.setAttribute('aria-label', `Next project: ${nextProject.querySelector('h2').textContent}`);

    const opener = projects.get(history.state?.[historyKey]);
    previewDialog.open(() => opener?.getClientRects().length ? opener : heading);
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

  nextLink.addEventListener('click', event => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    history.replaceState(history.state, '', projectUrl(nextProject));
    syncOverlay();
    title.focus({ preventScroll: true });
  });
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    if (event.shiftKey && document.activeElement === closeButton) {
      event.preventDefault();
      nextLink.focus();
    } else if (!event.shiftKey && document.activeElement === nextLink) {
      event.preventDefault();
      closeButton.focus();
    }
  });

  window.addEventListener('popstate', syncOverlay);
  window.addEventListener('hashchange', syncOverlay);
  if (projectFromLocation() && !history.state?.[historyKey]) {
    // Give a shared preview link a Work entry behind it so Back closes the dialog.
    const sharedUrl = projectUrl(projectFromLocation());
    history.replaceState(history.state, '', projectUrl(null));
    history.pushState({ ...history.state, [historyKey]: true }, '', sharedUrl);
  }
  syncOverlay();
}
