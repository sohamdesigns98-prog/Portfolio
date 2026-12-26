const stage = document.querySelector('.archipelago-hero');
const host = stage.querySelector('[data-archipelago-scene]');
const intro = stage.querySelector('[data-archipelago-intro]');
const scrollCue = intro.querySelector('button');
const fallback = stage.querySelector('[data-archipelago-fallback]');
const drawer = stage.querySelector('.archipelago-detail');
const title = drawer.querySelector('h2');
const role = drawer.querySelector('[data-detail-role]');
const time = drawer.querySelector('[data-detail-time]');
const summary = drawer.querySelector('[data-detail-summary]');
const link = drawer.querySelector('[data-detail-link]');
const dock = document.querySelector('.home-strip[data-portfolio-dock]');
const projects = dock.querySelector('.home-strip-projects');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
// The scene builds for about 10 seconds. Reveal actions as the first islands rise.
const dockFormationDelay = 2400;

const chapters = {
  film: {
    title: 'Filmmaking',
    role: 'Filmmaking and visual storytelling',
    time: '2017–2020 · Mass media studies',
    summary: 'I took what I knew about framing into moving images and started working with sound, pacing, and cuts.',
    href: 'about.html',
    link: 'See the About moodboard ↗',
  },
  mumbai: {
    title: 'Mumbai / Advertising',
    role: 'Art direction and brand identity',
    time: '2022–2024 · Kakkoii',
    summary: 'I worked on identities and campaigns that had to hold up across very different settings, from a single poster to an entire school.',
    href: 'manthan-case-study.html',
    link: 'Read the Manthan case study ↗',
  },
  bangalore: {
    title: 'Bangalore',
    role: 'Product design and research',
    time: '2024–2025 · Ownpath',
    summary: 'I mapped how people move through digital products, from Kiwi’s onboarding to Koolio’s audio creation and editing workflows.',
    href: 'koolio-case-study.html',
    link: 'Read the Koolio case study ↗',
  },
  sydney: {
    title: 'Sydney / UTS',
    role: 'Interaction design and research',
    time: '2025–present · University of Technology Sydney',
    summary: 'I explore how places, memories, and interfaces can respond to the people who use them.',
    href: 'work.html#project/still-here',
    link: 'View Still Here ↗',
  },
};

function mountTree(signal) {
  if (reduce.matches) return () => {};
  const tree = document.createElement('pixel-play');
  tree.setAttribute('trees', 'maple');
  tree.setAttribute('wind', 'breezy');
  tree.setAttribute('aria-label', 'Pixel maple. Tap it or drag a branch.');
  intro.querySelector('.archipelago-tree').append(tree);

  let observer;
  customElements.whenDefined('pixel-play').then(() => {
    if (!tree.isConnected || signal.aborted) return;
    const root = tree.shadowRoot;
    const showTree = () => {
      if (!root.querySelector('[data-status="ready"]')) return;
      root.querySelector('canvas').style.touchAction = 'none';
      tree.dataset.ready = '';
      observer.disconnect();
    };
    observer = new MutationObserver(showTree);
    observer.observe(root, { subtree: true, attributes: true, attributeFilter: ['data-status'] });
    showTree();
  });

  return () => {
    observer?.disconnect();
    tree.remove();
  };
}

function boot() {
  const events = new AbortController();
  const { signal } = events;
  let scene;
  let watchdog;
  let started = false;
  let returning = false;
  let visible = true;
  let openerExit;
  let dockEntrance;
  let dockTimer;

  stage.removeAttribute('data-state');
  intro.inert = false;
  intro.style.removeProperty('opacity');
  scrollCue.hidden = false;
  fallback.hidden = true;
  dock.inert = true;
  projects.inert = true;
  dock.style.setProperty('--dock-opacity', 0);
  dock.style.setProperty('--dock-expand', 0);
  closeChapter();
  let removeTree = mountTree(signal);

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncScene();
  });
  observer.observe(stage);

  function syncScene() {
    scene?.setActive(!document.hidden && (visible || stage.dataset.state !== 'ready'));
  }

  function finishOpener() {
    if (document.activeElement === scrollCue) stage.querySelector('h1').focus({ preventScroll: true });
    intro.inert = true;
    scrollCue.hidden = true;
    intro.style.opacity = '0';
    removeTree();
  }

  function finishDock() {
    dock.style.setProperty('--dock-opacity', 1);
    dock.style.setProperty('--dock-expand', 1);
    dock.inert = false;
    projects.inert = false;
  }

  function showDock() {
    clearTimeout(dockTimer);
    if (!dock.inert || dockEntrance) return;
    if (returning || reduce.matches || !window.gsap) {
      finishDock();
      return;
    }
    dockEntrance = window.gsap.timeline()
      .to(dock, { '--dock-opacity': 1, duration: .28, ease: 'power2.out',
        onComplete: () => { dock.inert = false; } })
      .to(dock, { '--dock-expand': 1, duration: .52, ease: 'power3.out',
        onComplete: finishDock }, '+=0.08');
  }

  function queueDockEntrance() {
    clearTimeout(dockTimer);
    if (!dock.inert || dockEntrance) return;
    if (returning || reduce.matches) showDock();
    else dockTimer = setTimeout(showDock, dockFormationDelay);
  }

  reduce.addEventListener('change', event => {
    removeTree();
    if (!started) removeTree = mountTree(signal);
    if (event.matches && openerExit) openerExit.finish();
    if (event.matches && dockEntrance) {
      dockEntrance.kill();
      finishDock();
    } else if (event.matches && stage.dataset.state === 'building') showDock();
  }, { signal });

  function closeChapter(restoreFocus = false) {
    drawer.hidden = true;
    if (restoreFocus) scene?.canvas.focus({ preventScroll: true });
  }

  function resetOverview(restoreFocus = false) {
    closeChapter(restoreFocus);
    scene.focus();
  }

  function sceneIsInteractive() {
    return stage.dataset.state === 'building' || stage.dataset.state === 'ready';
  }

  function selectChapter(id) {
    if (!sceneIsInteractive()) return;
    const chapter = chapters[id];
    title.textContent = chapter.title;
    role.textContent = chapter.role;
    time.textContent = chapter.time;
    summary.textContent = chapter.summary;
    link.href = chapter.href;
    link.textContent = chapter.link;
    drawer.hidden = false;
    title.focus({ preventScroll: true });
    scene.focus(id);
  }

  function fail() {
    clearTimeout(watchdog);
    openerExit?.cancel();
    openerExit = undefined;
    const hadFocus = stage.contains(document.activeElement);
    scene?.dispose();
    scene = undefined;
    closeChapter();
    fallback.hidden = false;
    stage.dataset.state = 'fallback';
    finishOpener();
    showDock();
    if (hadFocus) fallback.querySelector('a').focus({ preventScroll: true });
  }

  // Fetch during the hold, then let the warmed renderer start when the fade ends.
  const module = import('./archipelago-scene.js').catch(() => null);
  async function enter() {
    if (started) return;
    started = true;
    watchdog = setTimeout(fail, 25000);
    const engine = await module;
    if (signal.aborted || !fallback.hidden) return;
    try {
      if (!engine) throw new Error('The archipelago module could not load.');
      scene = engine.mountArchipelago({
        container: host,
        waitForBuild: true,
        async onFirstFrame() {
          clearTimeout(watchdog);
          if (!reduce.matches && !returning && typeof intro.animate === 'function') {
            openerExit = intro.animate([{ opacity: 1 }, { opacity: 0 }], {
              duration: 680, easing: 'cubic-bezier(.35,.05,.25,1)', fill: 'forwards'
            });
            try { await openerExit.finished; } catch { return; }
          }
          if (signal.aborted || !scene) return;
          finishOpener();
          openerExit?.cancel();
          openerExit = undefined;
          stage.dataset.state = 'building';
          scene.canvas.tabIndex = 0;
          scene.startBuild(returning);
          queueDockEntrance();
        },
        onReady() {
          stage.dataset.state = 'ready';
          showDock();
          syncScene();
        },
        onReplay() {
          closeChapter();
          stage.dataset.state = 'building';
          queueDockEntrance();
        },
        onError: fail,
        onSelectChapter: selectChapter,
      });
      scene.canvas.addEventListener('dblclick', () => closeChapter(), { signal });
      syncScene();
    } catch {
      fail();
    }
  }

  window.addEventListener('wheel', event => {
    if (!event.ctrlKey && !event.shiftKey && event.deltaY > Math.abs(event.deltaX)) enter();
  }, { passive: true, signal });

  let touchStart;
  stage.addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 ? event.touches[0] : undefined;
  }, { passive: true, signal });
  stage.addEventListener('touchmove', event => {
    if (started || !touchStart || event.touches.length !== 1) return;
    const point = event.touches[0];
    const rise = touchStart.clientY - point.clientY;
    if (rise > 30 && rise > Math.abs(touchStart.clientX - point.clientX)) enter();
  }, { passive: true, signal });
  scrollCue.addEventListener('click', enter, { signal });
  const arrive = () => {
    returning = true;
    finishOpener();
    finishDock();
    enter();
  };
  window.addEventListener('portfolio-dock-arrival', arrive, { signal });
  window.addEventListener('portfolio-profile-docking', () => dockEntrance?.kill(), { signal });
  if (document.documentElement.hasAttribute('data-dock-arrival')) arrive();

  drawer.querySelector('button').addEventListener('click', () => resetOverview(true), { signal });
  document.addEventListener('visibilitychange', syncScene, { signal });
  window.addEventListener('keydown', event => {
    if (!started && ['ArrowDown', 'PageDown', ' ', 'End'].includes(event.key) &&
        !event.target.closest?.('a, button, input, textarea, [contenteditable]')) {
      event.preventDefault();
      enter();
      return;
    }
    if (event.key === 'Escape') {
      if (!drawer.hidden) resetOverview(true);
      else if (document.activeElement === scene?.canvas) scene.canvas.blur();
      return;
    }
    if (!scene || !visible || event.repeat || event.metaKey || event.ctrlKey || event.altKey ||
        event.target.closest?.('input, textarea, select, [contenteditable]')) return;
    if (event.key.toLowerCase() === 'r' && sceneIsInteractive()) scene.replayBuild();
  }, { signal });

  return () => {
    events.abort();
    openerExit?.cancel();
    dockEntrance?.kill();
    removeTree();
    clearTimeout(watchdog);
    clearTimeout(dockTimer);
    observer.disconnect();
    scene?.dispose();
  };
}

let dispose = boot();
window.addEventListener('pagehide', () => dispose());
window.addEventListener('pageshow', event => {
  if (event.persisted) dispose = boot();
});
