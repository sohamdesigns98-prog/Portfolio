export function renderPreviewMedia(container, items) {
  const media = items.map(({ type, src, alt, width, height }) => {
    const element = document.createElement(type === 'video' ? 'video' : 'img');
    element.src = src;
    element.width = width;
    element.height = height;
    if (type === 'video') {
      element.setAttribute('aria-label', alt);
      element.controls = true;
      element.muted = true;
      element.loop = true;
      element.playsInline = true;
      element.preload = 'metadata';
    } else {
      element.alt = alt;
      element.decoding = 'async';
    }
    return element;
  });
  container.replaceChildren(...media);
}

export function bindPreviewDialog(dialog, requestClose) {
  const page = document.documentElement;
  const sheet = dialog.querySelector('.case-overlay-sheet');
  const closeButton = dialog.querySelector('.case-overlay-close');
  let previousScroll;
  let returnFocus;
  let pressedBackdrop = false;

  closeButton.addEventListener('click', requestClose);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    requestClose();
  });
  dialog.addEventListener('pointerdown', event => {
    pressedBackdrop = event.target === dialog;
  });
  dialog.addEventListener('click', event => {
    if (pressedBackdrop && event.target === dialog) requestClose();
    pressedBackdrop = false;
  });

  return {
    open(focusTarget) {
      if (!dialog.open) {
        returnFocus = focusTarget;
        previousScroll = { left: window.scrollX, top: window.scrollY };
        page.style.setProperty('--case-overlay-top', `-${previousScroll.top}px`);
        page.style.setProperty('--case-overlay-scrollbar', `${window.innerWidth - page.clientWidth}px`);
        page.classList.add('case-overlay-active');
        dialog.showModal();
        // Resolve the starting style before applying the entrance transition.
        sheet.getBoundingClientRect();
      }
      dialog.classList.add('is-visible');
      sheet.scrollTop = 0;
      closeButton.focus({ preventScroll: true });
    },
    async close() {
      if (!dialog.open || !dialog.classList.contains('is-visible')) return;
      dialog.classList.remove('is-visible');
      sheet.querySelectorAll('video').forEach(video => video.pause());
      await Promise.allSettled(sheet.getAnimations().map(animation => animation.finished));
      if (dialog.classList.contains('is-visible')) return;
      dialog.close();
      page.classList.remove('case-overlay-active');
      page.style.removeProperty('--case-overlay-top');
      page.style.removeProperty('--case-overlay-scrollbar');
      returnFocus?.()?.focus({ preventScroll: true });
      window.scrollTo({ ...previousScroll, behavior: 'instant' });
    }
  };
}
