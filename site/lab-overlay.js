import { previews } from './data/case-studies/lab/index.js';
import { bindPreviewDialog, renderPreviewMedia } from './project-preview-dialog.js';

const dialog = document.querySelector('.art-preview');

if (typeof dialog?.showModal === 'function') {
  const content = dialog.querySelector('.case-overlay-media');
  const previewDialog = bindPreviewDialog(dialog, () => previewDialog.close());
  dialog.addEventListener('close', () => {
    if (!dialog.open) content.replaceChildren();
  });

  document.querySelectorAll('[data-artwork]').forEach(card => {
    const preview = previews[card.dataset.artwork];
    const image = card.querySelector('img');
    const video = card.querySelector('video');
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-label', `Enlarge: ${image?.alt ?? video.getAttribute('aria-label')}`);
    if (image) {
      trigger.className = 'media-zoom';
      image.replaceWith(trigger);
      trigger.append(image);
    } else {
      trigger.className = 'art-preview-trigger icon-button';
      trigger.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6"/></svg>';
      video.after(trigger);
    }
    trigger.addEventListener('click', () => {
      video?.pause();
      renderPreviewMedia(content, preview.media);
      previewDialog.open(() => trigger);
    });
  });
}
