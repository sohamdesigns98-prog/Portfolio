/* ==========================================================
   Small, independent enhancements. The pages work without JS.
   1. Theme  2. Project filters and view  3. Section navigation
   4. Image viewer  5. Gentle reveals
   ========================================================== */
const root = document.documentElement;
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const reducedMotion = motionPreference.matches;

/* ---- 1. Theme preference; blocked storage is harmless. ---- */
const themeButtons = document.querySelectorAll('.theme-toggle');
function updateThemeButtons() {
  const dark = root.dataset.theme === 'dark';
  themeButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
    const label = button.querySelector('[data-theme-label]');
    if (label) label.textContent = dark ? 'Light theme' : 'Dark theme';
  });
}
updateThemeButtons();
themeButtons.forEach(button => button.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('portfolio-minimal-theme', root.dataset.theme); } catch { /* Use this visit's setting. */ }
  updateThemeButtons();
}));
document.querySelectorAll('[data-year]').forEach(element => {
  element.textContent = new Date().getFullYear();
});
const heroTree = document.querySelector('.home-hero pixel-play');
if (heroTree && reducedMotion) heroTree.setAttribute('wind', 'calm');
const treeCanvas = heroTree?.shadowRoot?.querySelector('canvas');
if (treeCanvas) treeCanvas.style.touchAction = 'pan-y pinch-zoom';
const heroLines = document.querySelectorAll('.home-hero .hero-line');
const heroTreeFrame = document.querySelector('.hero-tree');
const heroTitle = document.querySelector('.home-hero h1');
if (root.classList.contains('hero-intro') && (!window.gsap || !heroLines.length || !heroTreeFrame)) {
  root.classList.remove('hero-intro');
}
if (heroLines.length && heroTreeFrame && window.gsap && !reducedMotion) {
  gsap.set(heroLines, { y: 8 });
  gsap.set(heroTreeFrame, { y: 18 });
  gsap.to(heroLines, { opacity: 1, y: 0, duration: 0.85, stagger: 0.1, delay: 0.08, ease: 'power2.out' });
  gsap.to(heroTreeFrame, {
    opacity: 1,
    y: 0,
    duration: 1.05,
    delay: 0.2,
    ease: 'power2.out',
    onComplete() {
      root.classList.remove('hero-intro');
      gsap.set(heroTreeFrame, { clearProps: 'transform' });
      gsap.set(heroLines, { clearProps: 'transform' });
    }
  });
  if (heroTitle && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const lift = gsap.quickTo(heroTitle, 'y', { duration: 0.45, ease: 'power2.out' });
    heroTitle.addEventListener('pointerenter', () => lift(-4));
    heroTitle.addEventListener('pointerleave', () => lift(0));
  }
}

/* ---- 2. Filter and layout controls share the same project links. ---- */
const projects = [...document.querySelectorAll('.project-card')];
const filterButtons = [...document.querySelectorAll('[data-filter]')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  projects.forEach(project => {
    project.hidden = filter !== 'all' && project.dataset.category !== filter;
  });
  const count = projects.filter(project => !project.hidden).length;
  document.querySelector('[data-project-count]').textContent = `${String(count).padStart(2, '0')} ${count === 1 ? 'project' : 'projects'}`;
  document.querySelector('[data-filter-status]').textContent = `Showing ${count} ${filter === 'all' ? '' : filter + ' '}projects.`;
}));
const layoutButtons = [...document.querySelectorAll('[data-view]')];
layoutButtons.forEach(button => button.addEventListener('click', () => {
  document.querySelector('[data-project-layout]').dataset.projectLayout = button.dataset.view;
  layoutButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
}));

/* ---- 3. Highlight the section currently being read. ---- */
if ('IntersectionObserver' in window) {
  const sectionLinks = [...document.querySelectorAll('.case-nav a')];
  const sections = [...document.querySelectorAll('.case-section')];
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting);
    if (!visible.length) return;
    const id = visible[0].target.id;
    sectionLinks.forEach(link => {
      if (link.hash === `#${id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-18% 0px -55% 0px', threshold: 0 });
  sections.forEach(section => observer.observe(section));
}

/* ---- 4. Native dialog: Escape closes it and focus returns to the image. ---- */
const viewer = document.querySelector('.image-dialog');
if (viewer && typeof viewer.showModal === 'function') {
  const content = viewer.querySelector('.viewer-content');
  const closeButton = viewer.querySelector('.viewer-close');
  document.querySelectorAll('.case-body img, .collection-content img, .about-section img').forEach(image => {
    if (image.closest('a, button')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'media-zoom';
    button.setAttribute('aria-label', `Enlarge: ${image.alt}`);
    image.replaceWith(button);
    button.appendChild(image);
    button.addEventListener('click', () => {
      const expanded = document.createElement('img');
      expanded.src = image.currentSrc || image.src;
      expanded.alt = image.alt;
      const caption = document.createElement('p');
      caption.textContent = image.closest('figure')?.querySelector('figcaption')?.textContent || image.alt;
      content.replaceChildren(expanded, caption);
      viewer.showModal();
      closeButton.focus();
    });
  });
  closeButton.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    const bounds = viewer.getBoundingClientRect();
    if (event.target === viewer && (
      event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom
    )) viewer.close();
  });
  viewer.addEventListener('close', () => content.replaceChildren());
}

/* ---- 5. On the résumé, chrome stays out of the way until the mouse moves. ---- */
const resumeScreen = document.querySelector('.resume-screen');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (resumeScreen) {
  if (!finePointer) {
    resumeScreen.classList.add('is-chrome');
  } else {
    let hideTimer = 0;
    let overChrome = false;
    const header = resumeScreen.querySelector('.site-header');
    const footer = resumeScreen.querySelector('.site-footer');
    const hideChrome = () => {
      if (overChrome || header?.matches(':focus-within') || footer?.matches(':focus-within')) return;
      resumeScreen.classList.remove('is-chrome');
    };
    const showChrome = () => {
      resumeScreen.classList.add('is-chrome');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(hideChrome, 3000);
    };
    document.addEventListener('mousemove', showChrome);
    [header, footer].forEach(region => {
      region?.addEventListener('pointerenter', () => { overChrome = true; clearTimeout(hideTimer); resumeScreen.classList.add('is-chrome'); });
      region?.addEventListener('pointerleave', () => { overChrome = false; showChrome(); });
    });
    resumeScreen.addEventListener('focusin', () => resumeScreen.classList.add('is-chrome'));
  }
}

/* ---- 5b. Home page: shift emphasis with vertical page scroll. ---- */
const homePage = document.querySelector('.home-page .page-container');
if (homePage) {
  homePage.classList.add('has-scroll-focus');
  const scroller = document.scrollingElement;
  let scrollRange = 0;
  let frame = 0;

  const renderFocus = () => {
    frame = 0;
    const progress = Math.min(1, Math.max(0, scroller.scrollTop / Math.max(1, scrollRange)));
    const eased = progress * progress * (3 - 2 * progress);
    homePage.style.setProperty('--home-progress', eased.toFixed(4));
  };
  const queueFocus = () => {
    if (!motionPreference.matches && !frame) frame = requestAnimationFrame(renderFocus);
  };
  const measureFocus = () => {
    scrollRange = scroller.scrollHeight - scroller.clientHeight;
    queueFocus();
  };

  window.addEventListener('scroll', queueFocus, { passive: true });
  window.addEventListener('resize', measureFocus);
  window.addEventListener('pageshow', measureFocus);
  motionPreference.addEventListener('change', measureFocus);
  new ResizeObserver(measureFocus).observe(homePage);
  measureFocus();
}

/* ---- 5c. Home page: native horizontal scrolling and mouse drag. ---- */
const homeTrack = document.querySelector('.home-strip-track');
if (homeTrack) {
  const projectsFrame = homeTrack.parentElement;
  const maxScroll = () => homeTrack.scrollWidth - homeTrack.clientWidth;
  const updateFade = () => projectsFrame.classList.toggle('can-scroll', homeTrack.scrollLeft < maxScroll() - 1);
  homeTrack.addEventListener('scroll', updateFade, { passive: true });
  new ResizeObserver(updateFade).observe(homeTrack);
  updateFade();

  let wheelTarget = 0;
  let lastWheelTime = -Infinity;
  homeTrack.addEventListener('wheel', event => {
    if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) {
      lastWheelTime = -Infinity;
      return;
    }
    const position = homeTrack.scrollLeft;
    const limit = maxScroll();
    if (limit < 1 || (event.deltaY < 0 && position <= 0) || (event.deltaY > 0 && position >= limit - 1)) return;
    event.preventDefault();
    const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 :
      event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? homeTrack.clientWidth : 1;
    const start = event.timeStamp - lastWheelTime < 160 ? wheelTarget : position;
    wheelTarget = Math.max(0, Math.min(limit, start + event.deltaY * unit));
    lastWheelTime = event.timeStamp;
    homeTrack.scrollTo({ left: wheelTarget, behavior: motionPreference.matches ? 'instant' : 'smooth' });
  }, { passive: false });

  let pointer;
  let wasDragged = false;
  homeTrack.addEventListener('dragstart', event => event.preventDefault());
  homeTrack.addEventListener('pointerdown', event => {
    lastWheelTime = -Infinity;
    wasDragged = false;
    if (event.pointerType !== 'mouse' || event.button !== 0 || maxScroll() < 1) return;
    pointer = { id: event.pointerId, x: event.clientX, scroll: homeTrack.scrollLeft };
  });
  window.addEventListener('pointermove', event => {
    if (!pointer || event.pointerId !== pointer.id) return;
    const distance = event.clientX - pointer.x;
    if (!wasDragged) {
      if (Math.abs(distance) < 5) return;
      wasDragged = true;
      homeTrack.setPointerCapture(pointer.id);
      homeTrack.classList.add('is-dragging');
    }
    homeTrack.scrollLeft = pointer.scroll - distance;
  });
  const stopDragging = event => {
    if (!pointer || event.pointerId !== pointer.id) return;
    pointer = undefined;
    homeTrack.classList.remove('is-dragging');
  };
  window.addEventListener('pointerup', stopDragging);
  window.addEventListener('pointercancel', stopDragging);
  homeTrack.addEventListener('lostpointercapture', stopDragging);
  homeTrack.addEventListener('click', event => {
    if (!wasDragged || event.detail === 0) return;
    event.preventDefault();
    wasDragged = false;
  }, { capture: true });

  homeTrack.querySelectorAll('video[data-preview-src]').forEach(video => {
    const card = video.closest('a');
    let previewTimer;
    const stopPreview = () => {
      clearTimeout(previewTimer);
      video.pause();
      card.classList.remove('is-previewing');
    };

    card.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || event.buttons || motionPreference.matches || document.hidden) return;
      previewTimer = setTimeout(() => {
        if (!video.hasAttribute('src')) video.src = video.dataset.previewSrc;
        video.muted = true;
        video.play().catch(() => { /* Keep the thumbnail visible when playback is unavailable. */ });
      }, 150);
    });
    card.addEventListener('pointerleave', stopPreview);
    card.addEventListener('pointerdown', stopPreview);
    video.addEventListener('playing', () => {
      if (!video.paused) card.classList.add('is-previewing');
    });
    video.addEventListener('error', stopPreview);
    motionPreference.addEventListener('change', stopPreview);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopPreview();
    });
    window.addEventListener('pagehide', stopPreview);
  });

  const portfolioMenu = document.querySelector('.home-strip-menu');
  const portfolioSummary = portfolioMenu.querySelector('summary');
  document.addEventListener('click', event => {
    if (portfolioMenu.open && !portfolioMenu.contains(event.target)) portfolioMenu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !portfolioMenu.open) return;
    portfolioMenu.open = false;
    portfolioSummary.focus();
  });
}

/* ---- 6. Home → sub-page header handoff (sessionStorage + GSAP settle). ---- */
const HANDOFF_KEY = 'portfolio-nav-handoff';
const HANDOFF_TTL_MS = 1500;

function clearNavHandoff() {
  try { sessionStorage.removeItem(HANDOFF_KEY); } catch { /* Private mode. */ }
  root.classList.remove('nav-handoff');
}

function isPlainNavClick(event) {
  return event.button === 0
    && !event.metaKey
    && !event.ctrlKey
    && !event.shiftKey
    && !event.altKey;
}

function isInternalPortfolioPage(anchor) {
  if (!anchor || anchor.target === '_blank') return false;
  const href = anchor.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return false;
  try {
    const url = new URL(anchor.href, location.href);
    if (url.origin !== location.origin) return false;
    const file = url.pathname.split('/').pop() || '';
    if (!file || file === 'index.html') return false;
    return /\.html?$/i.test(file) || /\/lab\//i.test(url.pathname);
  } catch {
    return false;
  }
}

const homeStrip = document.querySelector('.home-strip');
if (homeStrip) {
  homeStrip.addEventListener('click', event => {
    const anchor = event.target.closest('a[href]');
    if (!anchor || !homeStrip.contains(anchor) || !isPlainNavClick(event) || !isInternalPortfolioPage(anchor)) return;
    const source = document.querySelector('.home-strip-identity') || homeStrip;
    const rect = source.getBoundingClientRect();
    try {
      sessionStorage.setItem(HANDOFF_KEY, JSON.stringify({
        fromHome: true,
        sourceRect: {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height
        },
        timestamp: Date.now()
      }));
    } catch { /* Storage blocked — navigate without a handoff. */ }
  });
}

const liveHeader = document.querySelector('body:not(.home-page) .site-header:not([hidden])');
const liveHeaderInner = liveHeader?.querySelector('.header-inner');
if (liveHeaderInner) {
  let handoff = null;
  try {
    const raw = sessionStorage.getItem(HANDOFF_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data?.fromHome && typeof data.timestamp === 'number' && Date.now() - data.timestamp <= HANDOFF_TTL_MS) {
        handoff = data;
      }
    }
  } catch { /* Ignore bad payloads. */ }
  try { sessionStorage.removeItem(HANDOFF_KEY); } catch { /* Private mode. */ }

  const canTween = handoff
    && handoff.sourceRect
    && window.gsap
    && !reducedMotion
    && !document.body.classList.contains('resume-screen');

  if (!canTween) {
    clearNavHandoff();
  } else {
    const from = handoff.sourceRect;
    const to = liveHeaderInner.getBoundingClientRect();
    const scale = Math.min(
      1.02,
      Math.max(0.88, Math.min(from.width / Math.max(to.width, 1), from.height / Math.max(to.height, 1)))
    );
    const fromX = (from.left + from.width / 2) - (to.left + to.width / 2);
    const fromY = (from.top + from.height / 2) - (to.top + to.height / 2);
    // Apply the start pose before dropping .nav-handoff so the header never flashes final.
    gsap.set(liveHeaderInner, { x: fromX, y: fromY, scale, opacity: 0.75, transformOrigin: '50% 0%' });
    root.classList.remove('nav-handoff');
    gsap.to(liveHeaderInner, {
      x: 0,
      y: 0,
      scale: 1,
      opacity: 1,
      duration: 0.42,
      ease: 'power3.out',
      onComplete() {
        gsap.set(liveHeaderInner, { clearProps: 'transform,opacity' });
      }
    });
  }
}

/* ---- 7. The reveal is optional; no content waits for an intro loader. ---- */
if ('IntersectionObserver' in window && !reducedMotion) {
  root.classList.add('js-motion');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.01 });
  document.querySelectorAll('.reveal, .case-body .fade').forEach(element => {
    element.classList.add('reveal');
    observer.observe(element);
  });
}
