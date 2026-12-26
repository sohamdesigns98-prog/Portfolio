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

function slidePillIndicator(active, previous, delay = 0) {
  if (!active || active === previous || motionPreference.matches) return;
  const to = active.getBoundingClientRect();
  const from = previous?.getBoundingClientRect();
  const x = from ? from.left + (from.width - to.width) / 2 - to.left : 0;
  const y = from ? from.top + (from.height - to.height) / 2 - to.top : 0;
  active.style.setProperty('--route-offset', `${x}px`);
  active.style.setProperty('--route-offset-y', `${y}px`);
  active.style.setProperty('--route-scale', from && to.width ? from.width / to.width : .85);
  active.style.setProperty('--route-delay', `${delay}ms`);
  active.classList.remove('is-moving');
  active.getBoundingClientRect();
  active.classList.add('is-moving');
  active.addEventListener('animationend', () => active.classList.remove('is-moving'), { once: true });
}

/* ---- 2. Restagger the Work cards after filtering. ---- */
const workProjects = [...document.querySelectorAll('.work-projects .work-card')];
const filterButtons = [...document.querySelectorAll('.work-filters [data-filter]')];
const filterStatus = document.querySelector('[data-filter-status]');

if (filterButtons.length) {
  let filterAnimations = [];
  const stopFilterMotion = () => {
    filterAnimations.forEach(animation => animation.cancel());
    filterAnimations = [];
  };

  filterButtons.forEach(button => button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    const filter = button.dataset.filter;
    const animate = !motionPreference.matches && typeof Element.prototype.animate === 'function';
    const first = new Map(animate
      ? workProjects.filter(card => !card.hidden).map(card => [card, card.getBoundingClientRect()])
      : []);
    stopFilterMotion();

    const previousButton = filterButtons.find(item => item.getAttribute('aria-pressed') === 'true');
    filterButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    slidePillIndicator(button, previousButton);
    workProjects.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });

    const visible = workProjects.filter(card => !card.hidden);
    const count = visible.length;
    filterStatus.textContent = `Showing ${count} ${filter === 'all' ? '' : filter + ' '}${count === 1 ? 'project' : 'projects'}.`;
    if (!animate) return;

    const positions = visible.map(card => [card, card.getBoundingClientRect()]);
    positions.forEach(([card, last]) => {
      const previous = first.get(card);
      if (!previous) {
        if (card.classList.contains('is-visible') || !root.classList.contains('js-motion')) {
          filterAnimations.push(card.animate(
            { opacity: [.35, 1] },
            { duration: 220, easing: 'ease-out' },
          ));
        }
        return;
      }

      // Translate independently of the reveal so text and media keep their proportions.
      const x = previous.left - last.left;
      const y = previous.top - last.top;
      if (Math.abs(x) < 1 && Math.abs(y) < 1) return;
      filterAnimations.push(card.animate(
        { translate: [`${x}px ${y}px`, '0px 0px'] },
        { duration: 340, easing: 'cubic-bezier(.2,.75,.25,1)' },
      ));
    });
  }));

  motionPreference.addEventListener('change', event => {
    if (event.matches) stopFilterMotion();
  });
}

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
  document.querySelectorAll('.case-body img, .editorial-hero img, .collection-content img, .about-section img').forEach(image => {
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

/* ---- 5. The résumé footer recedes when idle. ---- */
const resumeScreen = document.querySelector('.resume-screen');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (resumeScreen) {
  if (!finePointer) {
    resumeScreen.classList.add('is-chrome');
  } else {
    let hideTimer = 0;
    let overChrome = false;
    const footer = resumeScreen.querySelector('.site-footer');
    const hideChrome = () => {
      if (overChrome || footer.matches(':focus-within')) return;
      resumeScreen.classList.remove('is-chrome');
    };
    const showChrome = () => {
      resumeScreen.classList.add('is-chrome');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(hideChrome, 3000);
    };
    document.addEventListener('mousemove', showChrome);
    footer.addEventListener('pointerenter', () => {
      overChrome = true;
      clearTimeout(hideTimer);
      resumeScreen.classList.add('is-chrome');
    });
    footer.addEventListener('pointerleave', () => {
      overChrome = false;
      showChrome();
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
}

document.querySelectorAll('video[data-preview-src]').forEach(video => {
  const card = video.closest('a');
  let previewTimer;
  const stopPreview = () => {
    clearTimeout(previewTimer);
    video.pause();
    card.classList.remove('is-previewing');
  };

  const startPreview = () => {
    if (motionPreference.matches || document.hidden) return;
    clearTimeout(previewTimer);
    previewTimer = setTimeout(() => {
      if (!video.hasAttribute('src')) video.src = video.dataset.previewSrc;
      video.muted = true;
      video.play().catch(() => { /* Keep the thumbnail visible when playback is unavailable. */ });
    }, 150);
  };

  card.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && !event.buttons) startPreview();
  });
  card.addEventListener('pointerleave', () => {
    if (!card.matches(':focus-visible')) stopPreview();
  });
  card.addEventListener('focus', () => {
    if (card.matches(':focus-visible')) startPreview();
  });
  card.addEventListener('blur', () => {
    if (!card.matches(':hover') || !finePointer) stopPreview();
  });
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

const profile = document.querySelector('.home-strip-profile');
if (profile) {
  const pill = profile.closest('.home-strip-identity');
  const links = document.getElementById(profile.getAttribute('aria-controls'));
  let hoverTimer;

  function showProfileLinks(open) {
    clearTimeout(hoverTimer);
    links.hidden = !open;
    profile.setAttribute('aria-expanded', String(open));
  }

  pill.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => showProfileLinks(true), 90);
  });
  pill.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(hoverTimer);
    if (!pill.matches(':focus-within')) hoverTimer = setTimeout(() => showProfileLinks(false), 200);
  });
  pill.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible')) showProfileLinks(true);
  });
  pill.addEventListener('focusout', event => {
    if (!pill.contains(event.relatedTarget) && !pill.matches(':hover')) showProfileLinks(false);
  });
  profile.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    showProfileLinks(true);
    links.querySelector('a').focus();
  });
  document.addEventListener('click', event => {
    if (!pill.contains(event.target)) showProfileLinks(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || links.hidden) return;
    if (links.contains(document.activeElement)) profile.focus();
    showProfileLinks(false);
  });
}

/* ---- 6. Dock the same visual pill between Home and the section header. ---- */
const menu = document.querySelector('.site-header:not([hidden]) [data-portfolio-dock]');
const activeMenuLink = menu?.querySelector('[aria-current="page"]');
const visiblePill = document.querySelector('.home-strip[data-portfolio-dock]') ?? menu;
const pillHandoffKey = 'portfolio-pill-docking';

if (visiblePill) {
  const routeKey = path => path.replace(/\.html$/, '').replace(/\/index$/, '/');
  const route = routeKey(location.pathname);
  const directory = location.pathname.slice(0, location.pathname.lastIndexOf('/') + 1);
  const fromBrowserHistory = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  let destination;
  let dockAnimation;
  let profileTimeline;
  let restoreProfile;
  let settledHandoff = false;

  function savePill() {
    try {
      if (motionPreference.matches) {
        sessionStorage.removeItem(pillHandoffKey);
        return;
      }
      const { left, top, width, height, bottom } = visiblePill.getBoundingClientRect();
      if (!width || !height || bottom <= 0 || top >= innerHeight) return;
      sessionStorage.setItem(pillHandoffKey, JSON.stringify({
        route, destination, directory, time: Date.now(),
        home: Boolean(profile),
        settled: settledHandoff,
        active: activeMenuLink?.getAttribute('href'),
        rect: { left, top, width, height }
      }));
    } catch { /* Navigation works without storage. */ }
  }

  function restorePill(historyVisit) {
    let handoff;
    try {
      handoff = JSON.parse(sessionStorage.getItem(pillHandoffKey));
      sessionStorage.removeItem(pillHandoffKey);
    } catch { /* Ignore unavailable storage or invalid data. */ }

    const age = Date.now() - handoff?.time;
    if (motionPreference.matches || handoff?.directory !== directory || handoff.route === route ||
        (!historyVisit && handoff.destination !== route) || age < 0 || age > 4000) return;

    if (handoff.settled && !historyVisit) return;

    const docking = Boolean(profile) !== handoff.home;
    if (docking) {
      if (profile) {
        root.dataset.dockArrival = '';
        window.dispatchEvent(new Event('portfolio-dock-arrival'));
      }
      dockAnimation?.cancel();
      const to = visiblePill.getBoundingClientRect();
      const from = handoff.rect;
      if (to.width && to.height && from?.width && from.height) {
        const x = from.left + from.width / 2 - to.left - to.width / 2;
        const y = from.top + from.height / 2 - to.top - to.height / 2;
        const scale = from.width / to.width;
        dockAnimation = visiblePill.animate([
          { transform: `translate(${x}px, ${y}px) scaleX(${scale})` },
          { transform: 'none' }
        ], { duration: 540, easing: getComputedStyle(root).getPropertyValue('--pill-ease').trim() });
      }
    }

    const fromLink = [...(menu?.querySelectorAll('a') ?? [])]
      .find(link => link.getAttribute('href') === handoff.active);
    if (fromLink || (docking && menu)) slidePillIndicator(activeMenuLink, fromLink, docking ? 130 : 0);
  }

  profile?.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        motionPreference.matches || !window.gsap) return;
    event.preventDefault();
    if (profileTimeline) return;

    const preview = document.querySelector('.home-page .site-header');
    const previewDock = preview?.querySelector('[data-portfolio-dock]');
    const fullLabel = profile.querySelector('.home-profile-name');
    const shortLabel = profile.querySelector('.home-profile-short');
    if (!previewDock || !fullLabel || !shortLabel) {
      location.assign(profile.href);
      return;
    }

    const main = visiblePill.closest('main');
    const hero = main.querySelector('.archipelago-stage');
    const items = [...previewDock.children];
    const menuLinks = document.getElementById(profile.getAttribute('aria-controls'));
    const gsap = window.gsap;
    const navigate = () => {
      settledHandoff = true;
      destination = routeKey(new URL(profile.href).pathname);
      savePill();
      location.assign(profile.href);
    };

    window.dispatchEvent(new Event('portfolio-profile-docking'));
    const currentExpansion = visiblePill.style.getPropertyValue('--dock-expand');
    main.inert = true;
    document.body.classList.add('is-profile-docking');
    profile.setAttribute('aria-expanded', 'false');
    menuLinks.hidden = true;
    preview.inert = true;
    preview.dataset.dockPreview = '';
    previewDock.style.visibility = 'hidden';

    const target = previewDock.getBoundingClientRect();
    const profileWidth = profile.getBoundingClientRect().width;
    const compactWidth = profileWidth - fullLabel.getBoundingClientRect().width + shortLabel.offsetWidth;
    const from = () => profile.getBoundingClientRect();
    gsap.set(profile, { width: profileWidth });
    gsap.set(previewDock, { width: compactWidth, autoAlpha: 0 });
    gsap.set(items, { opacity: 0, y: 4 });

    restoreProfile = () => {
      profileTimeline?.kill();
      profileTimeline = undefined;
      gsap.set([profile, previewDock, hero, ...items], { clearProps: 'width,transform,opacity,visibility' });
      visiblePill.style.setProperty('--dock-expand', currentExpansion);
      delete profile.dataset.compact;
      delete preview.dataset.dockPreview;
      preview.inert = false;
      main.inert = false;
      document.body.classList.remove('is-profile-docking');
    };

    profileTimeline = gsap.timeline({ onComplete: navigate })
      .to(visiblePill, { '--dock-expand': 0, duration: .32, ease: 'power2.out' }, 'collapse')
      .to(profile, { width: compactWidth, duration: .32, ease: 'power2.out' }, 'collapse')
      .call(() => { profile.dataset.compact = ''; }, [], 'collapse+=0.10')
      .to(hero, { y: -22, duration: .48, ease: 'power2.out' }, 'glide')
      .to(profile, {
        x: () => target.left + target.width / 2 - from().left - from().width / 2,
        y: () => target.top + target.height / 2 - from().top - from().height / 2,
        duration: .48, ease: 'power2.out',
      }, 'glide')
      .to(previewDock, { width: target.width, autoAlpha: 1, duration: .46, ease: 'power3.out' }, 'expand')
      .to(profile, { opacity: 0, duration: .17 }, 'expand')
      .to(items, { opacity: 1, y: 0, duration: .24, stagger: .035, ease: 'power2.out' }, 'expand+=0.18');
  });

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target.closest('a[href]');
    if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
    const url = new URL(anchor.href);
    if (url.origin !== location.origin || routeKey(url.pathname) === route || !url.pathname.startsWith(directory) ||
        !/^(?:[^/]+\.html|[^/.]*)$/.test(url.pathname.slice(directory.length))) return;

    destination = routeKey(url.pathname);
    savePill();
  });
  window.addEventListener('pagehide', () => {
    savePill();
    destination = undefined;
    settledHandoff = false;
    dockAnimation?.cancel();
    restoreProfile?.();
    restoreProfile = undefined;
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted || fromBrowserHistory) restorePill(true);
  });
  motionPreference.addEventListener('change', event => {
    if (event.matches) {
      dockAnimation?.cancel();
      if (profileTimeline) profileTimeline.progress(1);
    }
  });
  if (!fromBrowserHistory) restorePill(false);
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
