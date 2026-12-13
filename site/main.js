/* ==========================================================
   Small, independent enhancements. The pages work without JS.
   1. Theme  2. Project filters and view  3. Section navigation
   4. Image viewer  5. Gentle reveals
   ========================================================== */
const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- 1. Theme preference; blocked storage is harmless. ---- */
const themeButton = document.querySelector('.theme-toggle');
function updateThemeButton() {
  const dark = root.dataset.theme === 'dark';
  themeButton?.setAttribute('aria-pressed', String(dark));
  themeButton?.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
}
updateThemeButton();
themeButton?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('portfolio-minimal-theme', root.dataset.theme); } catch { /* Use this visit's setting. */ }
  updateThemeButton();
});
document.querySelectorAll('[data-year]').forEach(element => {
  element.textContent = new Date().getFullYear();
});
const heroTree = document.querySelector('.home-hero pixel-play');
if (heroTree && reducedMotion) heroTree.setAttribute('wind', 'calm');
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

/* ---- 5b. Home page: header and footer rules wait for stillness, then show. ---- */
const homeHero = document.querySelector('.home-hero');
if (homeHero) {
  if (!finePointer) {
    document.body.classList.add('is-rules');
  } else {
    let rulesTimer = 0;
    const hideRules = () => document.body.classList.remove('is-rules');
    const scheduleRules = () => {
      hideRules();
      clearTimeout(rulesTimer);
      rulesTimer = setTimeout(() => document.body.classList.add('is-rules'), 3000);
    };
    scheduleRules();
    document.addEventListener('mousemove', scheduleRules);
  }
}

/* ---- 6. The reveal is optional; no content waits for an intro loader. ---- */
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
