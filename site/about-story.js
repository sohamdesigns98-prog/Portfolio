(() => {
  const journey = document.querySelector("[data-about-journey]");
  if (!journey) return;

  const header = document.querySelector(".site-header");
  const stage = journey.querySelector(".about-stage");
  const chapters = [...journey.querySelectorAll(".about-chapter")];
  const indexLinks = [...journey.querySelectorAll(".about-dial a")];
  const controls = journey.querySelector(".about-step-controls");
  const counter = controls.querySelector(".about-counter");
  const previous = controls.querySelector('[data-direction="-1"]');
  const next = controls.querySelector('[data-direction="1"]');
  const video = journey.querySelector("video");
  const play = journey.querySelector("[data-motion-toggle]");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const compact = matchMedia("(max-width: 760px)");
  const last = chapters.length - 1;
  let enabled = false;
  let active = -1;
  let requested = null;
  let displayed = 0;
  let frame = 0;
  let lastFrame;
  let lastScroll = -Infinity;
  let start;
  let step;

  const clamp = value => Math.min(last, Math.max(0, value));
  const readProgress = () => clamp((window.scrollY - start) / step);
  chapters.forEach((chapter, index) => chapter.style.setProperty("--slot", index));

  function showChapter(index) {
    if (active === index) return;
    if (chapters[active]?.contains(document.activeElement) ||
        indexLinks.includes(document.activeElement)) {
      indexLinks[index].focus({ preventScroll: true });
    }
    active = index;
    chapters.forEach((chapter, i) => {
      chapter.inert = i !== index;
      chapter.classList.toggle("is-current", i === index);
      indexLinks[i].tabIndex = i === index ? 0 : -1;
      if (i === index) indexLinks[i].setAttribute("aria-current", "step");
      else indexLinks[i].removeAttribute("aria-current");
    });
    if (!chapters[index].contains(video)) video.pause();
    counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`;
    previous.setAttribute("aria-disabled", String(index === 0));
    next.setAttribute("aria-disabled", String(index === last));
  }

  function paint(progress) {
    journey.style.setProperty("--about-progress", progress);
    showChapter(Math.round(progress));
  }

  function render(time) {
    frame = 0;
    if (!enabled) return;
    const progress = readProgress();
    const scrolling = time - lastScroll < 140;
    // Track the scroll continuously, then dock on the nearest chapter when it settles.
    const target = scrolling && !reduce.matches ? progress : Math.round(progress);
    const dt = lastFrame === undefined ? 16 : Math.min(36, time - lastFrame);
    lastFrame = time;

    if (requested !== null && Math.abs(progress - requested) < .02) requested = null;
    if (reduce.matches || Math.abs(target - displayed) < .005) {
      displayed = target;
      lastFrame = undefined;
    } else {
      displayed += (target - displayed) * (1 - Math.exp(-dt / 105));
    }
    paint(displayed);
    if (!reduce.matches && (scrolling || lastFrame !== undefined)) schedule();
  }

  function schedule() {
    if (enabled && !frame) frame = requestAnimationFrame(render);
  }

  function measure() {
    const wasEnabled = enabled;
    const headerHeight = header.offsetHeight;
    document.body.style.setProperty("--about-header", `${headerHeight}px`);
    step = Math.round(window.innerHeight * .61);
    journey.style.setProperty("--about-travel", `${step * last}px`);

    enabled = window.innerWidth >= 355 && window.innerHeight - headerHeight >= (compact.matches ? 600 : 460);
    journey.classList.toggle("is-scroll-story", enabled);
    if (enabled && chapters.some(chapter => chapter.offsetHeight > stage.clientHeight - (compact.matches ? 65 : 56))) {
      enabled = false;
      journey.classList.remove("is-scroll-story");
    }
    controls.hidden = !enabled;

    if (!enabled) {
      if (wasEnabled) {
        chapters.forEach(chapter => {
          chapter.inert = false;
          chapter.classList.remove("is-current");
        });
        indexLinks.forEach(link => {
          link.removeAttribute("aria-current");
          link.removeAttribute("tabindex");
        });
      }
      active = -1;
      requested = null;
      return;
    }
    start = journey.getBoundingClientRect().top + window.scrollY - headerHeight;
    displayed = Math.round(readProgress());
    paint(displayed);
  }

  function goTo(index, immediate = false) {
    if (!enabled) return;
    requested = index;
    window.scrollTo({
      top: start + index * step,
      behavior: immediate || reduce.matches ? "instant" : "smooth"
    });
    schedule();
  }

  function followHash() {
    const index = chapters.findIndex(chapter => "#" + chapter.id === location.hash);
    if (index !== -1) goTo(index, true);
  }

  document.querySelectorAll('.about-opening a[href^="#"], .about-dial a').forEach(link => {
    link.addEventListener("click", event => {
      if (!enabled || event.defaultPrevented || event.metaKey || event.ctrlKey ||
          event.altKey || event.shiftKey || event.button !== 0) return;
      const index = chapters.findIndex(chapter => "#" + chapter.id === link.hash);
      if (index === -1) return;
      event.preventDefault();
      goTo(index);
    });
  });

  for (const button of [previous, next]) {
    button.addEventListener("click", () => {
      const from = requested ?? active;
      const target = clamp(from + Number(button.dataset.direction));
      if (target !== from) goTo(target);
    });
  }

  journey.querySelector(".about-index").addEventListener("keydown", event => {
    if (!enabled) return;
    const direction = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[event.key];
    if (!direction) return;
    event.preventDefault();
    goTo(clamp((requested ?? active) + direction));
  });

  video.controls = false;
  play.hidden = false;
  play.addEventListener("click", async () => {
    if (!video.paused) {
      video.pause();
      return;
    }
    try {
      await video.play();
    } catch {
      // If playback fails, leave the browser's own media controls available.
      video.controls = true;
      play.hidden = true;
    }
  });
  video.addEventListener("play", () => { play.textContent = "Pause clip"; });
  video.addEventListener("pause", () => { play.textContent = "Play clip"; });

  const cancelRequest = () => { requested = null; };
  window.addEventListener("wheel", cancelRequest, { passive: true });
  window.addEventListener("touchstart", cancelRequest, { passive: true });
  window.addEventListener("keydown", event => {
    if (!event.defaultPrevented && ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) cancelRequest();
  });
  window.addEventListener("scroll", () => {
    lastScroll = performance.now();
    schedule();
  }, { passive: true });
  window.addEventListener("hashchange", followHash);
  window.addEventListener("resize", measure, { passive: true });
  reduce.addEventListener("change", schedule);

  measure();
  followHash();
  document.fonts.ready.then(() => {
    measure();
    followHash();
  });
})();
