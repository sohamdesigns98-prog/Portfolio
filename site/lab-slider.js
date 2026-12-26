import { previews } from './data/case-studies/lab/index.js';
import { bindPreviewDialog, renderPreviewMedia } from './project-preview-dialog.js';

const slider = document.querySelector('.lab-slider');
const viewport = slider.querySelector('.lab-slider-viewport');
const titles = slider.querySelector('.lab-slider-titles');
const indices = slider.querySelector('.lab-slider-indices');
const status = slider.querySelector('[role="status"]');
const next = slider.querySelector('[data-step="1"]');
const exit = document.querySelector('.lab-rolodex-exit');
const dialog = document.querySelector('.art-preview');
const content = dialog.querySelector('.case-overlay-media');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const previewDialog = bindPreviewDialog(dialog, () => previewDialog.close());

function createVideo() {
  const video = document.createElement('video');
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'none';
  video.setAttribute('aria-hidden', 'true');
  return video;
}

const clickThreshold = 6;
const mediaWindow = 1.9;
const settleRate = 24;
let cleanupSlider;

export function destroyLabSlider() {
  cleanupSlider?.();
  cleanupSlider = undefined;
}

export function mountLabSlider() {
  destroyLabSlider();

  const listeners = new AbortController();
  const on = (element, type, callback, options) => {
    element.addEventListener(type, callback, { ...options, signal: listeners.signal });
  };

  const studies = Object.entries(previews).filter(([id]) =>
    id.startsWith('visual-exploration-') && Number(id.slice(-2)) <= 22,
  );

  const slides = studies.map(([id, { media: items }], index) => {
    const cover = items[0];
    const name = cover.alt;
    const number = String(index + 1).padStart(3, '0');

    const card = document.createElement('button');
    card.className = 'lab-slider-card';
    card.dataset.project = id;
    card.style.setProperty('--cover-width', cover.width + 'px');
    card.style.setProperty('--cover-ratio', cover.width / cover.height);
    card.setAttribute('aria-label', 'Enlarge: ' + name);

    const media = cover.type === 'video' ? createVideo() : document.createElement('img');
    const video = cover.type === 'video' ? media : null;
    if (media === video) {
      media.preload = 'metadata';
    } else {
      media.alt = '';
      media.decoding = 'async';
      media.draggable = false;
    }
    card.append(media);

    card.type = 'button';
    card.setAttribute('aria-haspopup', 'dialog');
    on(card, 'click', () => {
      renderPreviewMedia(content, items);
      previewDialog.open(() => card);
      syncPlayback();
    });
    viewport.append(card);

    const title = document.createElement('span');
    title.textContent = name;
    titles.append(title);
    const label = document.createElement('span');
    label.textContent = number;
    indices.append(label);
    return { card, media, cover, video, title, label, number, name };
  });

  const clamp = value => Math.min(slides.length - 1, Math.max(0, value));
  const ease = progress => progress * progress * (3 - 2 * progress);
  let offsets = [];
  let position = 0;
  let targetPosition = 0;
  let velocity = 0;
  let active = -1;
  let announced = -1;
  let frame = 0;
  let lastFrame;
  let drag;
  let suppressClick = false;
  let wheelTimer;
  let wheeling = false;
  let playing;

  function clearRenderState() {
    for (const { card, title, label } of slides) {
      for (const element of [card, title, label]) {
        for (const property of ['clip-path', 'transform', 'opacity', 'z-index']) {
          element.style.removeProperty(property);
        }
      }
    }
  }

  function resetVideo(slide) {
    const { video } = slide;
    if (!video?.hasAttribute('src')) return;
    video.pause();
    video.removeAttribute('src');
    video.load();
    if (playing === video) playing = null;
  }

  function syncPlayback() {
    const slide = slides[active];
    const video = !reduce.matches && !document.hidden && !dialog.open &&
      !drag?.moved && !wheeling && position === targetPosition ? slide?.video : null;
    if (video === playing) return;
    playing?.pause();
    playing = video;
    if (video) {
      if (!video.hasAttribute('src')) video.src = slide.cover.src;
      video.play().catch(() => {});
    }
  }

  function offsetAt(value) {
    const index = Math.floor(value);
    return offsets[index] + (value - index) * ((offsets[index + 1] ?? offsets[index]) - offsets[index]);
  }

  function positionAt(offset) {
    if (offset <= 0) return 0;
    const nextIndex = offsets.findIndex(value => value > offset);
    if (nextIndex === -1) return slides.length - 1;
    const previous = offsets[nextIndex - 1];
    return nextIndex - 1 + (offset - previous) / (offsets[nextIndex] - previous);
  }

  function advance(elapsed) {
    if (reduce.matches || drag?.moved || wheeling) {
      position = targetPosition;
      velocity = 0;
      return;
    }

    const distance = position - targetPosition;
    const decay = Math.exp(-settleRate * elapsed);
    const slope = velocity + settleRate * distance;
    const remaining = (distance + slope * elapsed) * decay;
    velocity = (velocity - settleRate * slope * elapsed) * decay;
    if (distance * remaining <= 0 || (Math.abs(remaining) < .002 && Math.abs(velocity) < .04)) {
      position = targetPosition;
      velocity = 0;
    } else {
      position = targetPosition + remaining;
    }
  }

  function render(now) {
    frame = 0;
    const elapsed = lastFrame === undefined ? .016 : Math.min((now - lastFrame) / 1000, .034);
    lastFrame = now;
    advance(elapsed);

    const current = Math.round(position);
    const trackOffset = offsetAt(position);
    slides.forEach((slide, index) => {
      const { card, media, cover, video, title, label } = slide;
      const slot = index - position;
      const d = Math.abs(slot);
      const opacity = Math.max(0, 1 - ease(Math.min(1, d / .5)));
      const ends = Math.min(35, d * 8);
      const sides = d <= .15 ? 0 : Math.min(46, (d - .15) * 42);
      if (d < mediaWindow && !media.hasAttribute('src')) media.src = cover.src;
      if (video && d >= mediaWindow) resetVideo(slide);
      card.style.transform = `translate3d(0, ${offsets[index] - trackOffset}px, 0)`;
      card.style.clipPath = `inset(${ends.toFixed(2)}% ${sides.toFixed(2)}%)`;
      card.style.zIndex = String(Math.max(1, 100 - Math.round(d * 20)));
      const translate = `translateY(${slot * 120}px)`;
      title.style.transform = label.style.transform = translate;
      title.style.opacity = label.style.opacity = opacity;
      if (current !== active) {
        if (index !== current && document.activeElement === card) viewport.focus({ preventScroll: true });
        card.setAttribute('aria-hidden', String(index !== current));
        card.tabIndex = index === current ? 0 : -1;
      }
    });

    if (current !== active) {
      active = current;
      next.setAttribute('aria-disabled', String(active === slides.length - 1));
    }
    syncPlayback();
    if (position !== targetPosition) schedule();
    else {
      lastFrame = undefined;
      if (!drag && !wheeling && current !== announced) {
        const { number, name } = slides[current];
        status.textContent = number + ' of ' + slides.length + '. ' + name;
        announced = current;
      }
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function go(index, releaseVelocity = 0) {
    clearTimeout(wheelTimer);
    wheeling = false;
    targetPosition = clamp(index);
    const distance = targetPosition - position;
    // Bound release velocity so the spring approaches its target without overshooting.
    velocity = Math.sign(distance) * Math.min(
      Math.max(0, releaseVelocity * Math.sign(distance)),
      Math.abs(distance) * settleRate,
    );
    schedule();
  }

  function resize() {
    const gap = parseFloat(getComputedStyle(viewport).getPropertyValue('--lab-card-gap'));
    const heights = slides.map(({ card }) => card.getBoundingClientRect().height);
    offsets = heights.reduce((centers, height, index) => {
      centers.push(index === 0 ? 0 : centers[index - 1] + (heights[index - 1] + height) / 2 + gap);
      return centers;
    }, []);
    schedule();
  }

  on(dialog, 'close', () => {
    if (!dialog.open) {
      content.replaceChildren();
      syncPlayback();
    }
  });
  on(next, 'click', () => go(Math.round(targetPosition) + 1));
  on(document, 'keydown', event => {
    if (dialog.open || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      exit.click();
      return;
    }

    const destination = {
      ArrowUp: Math.round(targetPosition) - 1,
      ArrowDown: Math.round(targetPosition) + 1,
      Home: 0,
      End: slides.length - 1,
    }[event.key];
    if (destination === undefined) return;
    event.preventDefault();
    go(destination);
  });

  on(slider, 'wheel', event => {
    if (event.ctrlKey || drag || !event.cancelable) return;
    const delta = event.deltaY;
    if (Math.abs(event.deltaX) > Math.abs(delta)) return;
    if (!delta || (delta < 0 && targetPosition === 0) ||
        (delta > 0 && targetPosition === slides.length - 1)) return;
    event.preventDefault();
    clearTimeout(wheelTimer);
    if (reduce.matches) {
      if (!wheeling) go(Math.round(targetPosition) + Math.sign(delta));
    } else {
      const pixels = delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1);
      const wanted = positionAt(offsetAt(targetPosition) + pixels * 1.6);
      targetPosition = clamp(Math.max(targetPosition - 1, Math.min(targetPosition + 1, wanted)));
    }
    wheeling = true;
    wheelTimer = setTimeout(() => go(Math.round(targetPosition)), 90);
    schedule();
  }, { passive: false });

  on(viewport, 'dragstart', event => event.preventDefault());
  on(viewport, 'pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || drag) return;
    suppressClick = false;
    drag = {
      id: event.pointerId, x: event.clientX, y: event.clientY, position, moved: false,
      lastPosition: position, time: event.timeStamp, speed: 0,
    };
  });

  on(viewport, 'pointermove', event => {
    if (event.pointerId !== drag?.id) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.hypot(dx, dy) >= clickThreshold) suppressClick = true;
    if (!drag.moved) {
      if (Math.abs(dy) < clickThreshold || Math.abs(dx) > Math.abs(dy)) return;
      clearTimeout(wheelTimer);
      wheeling = false;
      drag.position = position;
      drag.moved = true;
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add('is-dragging');
    }

    const wanted = positionAt(offsetAt(drag.position) - dy);
    const elapsed = (event.timeStamp - drag.time) / 1000;
    if (elapsed > 0) {
      drag.speed = (wanted - drag.lastPosition) / elapsed;
      drag.lastPosition = wanted;
      drag.time = event.timeStamp;
    }
    targetPosition = reduce.matches ? Math.round(wanted) : wanted;
    schedule();
  });

  function release(event) {
    if (event.pointerId !== drag?.id) return;
    const gesture = drag;
    drag = undefined;
    viewport.classList.remove('is-dragging');
    if (event.type === 'pointerup' &&
        Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) >= clickThreshold) {
      suppressClick = true;
    }
    if (!gesture.moved) return;
    const isFlick = event.type === 'pointerup' && event.timeStamp - gesture.time < 80;
    const speed = isFlick ? gesture.speed : 0;
    const momentum = reduce.matches ? 0 : Math.max(-.55, Math.min(.55, speed * .07));
    const nearest = Math.round(targetPosition + momentum);
    const dy = event.clientY - gesture.y;
    const reducedSwipe = reduce.matches && isFlick && Math.abs(dy) > 36 && nearest === Math.round(gesture.position);
    // A pointerup can arrive before the last drag frame has painted.
    position = targetPosition;
    go(reducedSwipe ? nearest - Math.sign(dy) : nearest, speed);
  }

  on(window, 'pointerup', release);
  on(window, 'pointercancel', release);
  on(viewport, 'lostpointercapture', event => {
    if (event.target === viewport) release(event);
  });
  on(viewport, 'click', event => {
    const card = event.target.closest('.lab-slider-card');
    if (!card) return;
    if ((event.detail !== 0 && suppressClick) || wheeling || Math.abs(active - position) >= .35 ||
        card !== slides[active]?.card) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
    suppressClick = false;
  }, { capture: true });

  on(document, 'visibilitychange', syncPlayback);
  on(reduce, 'change', () => go(Math.round(targetPosition)));

  clearRenderState();
  slider.hidden = false;
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(viewport);
  resize();

  cleanupSlider = () => {
    cancelAnimationFrame(frame);
    clearTimeout(wheelTimer);
    listeners.abort();
    resizeObserver.disconnect();
    if (drag && viewport.hasPointerCapture(drag.id)) viewport.releasePointerCapture(drag.id);
    viewport.classList.remove('is-dragging');
    if (dialog.open) {
      void previewDialog.close();
      dialog.querySelector('.case-overlay-sheet').getAnimations().forEach(animation => animation.cancel());
    }
    content.replaceChildren();
    slides.forEach(resetVideo);
    clearRenderState();
    slider.hidden = true;
    viewport.replaceChildren();
    titles.replaceChildren();
    indices.replaceChildren();
    status.textContent = '';
  };
}

window.addEventListener('pagehide', destroyLabSlider);
window.addEventListener('pageshow', event => {
  if (event.persisted) mountLabSlider();
});
mountLabSlider();
