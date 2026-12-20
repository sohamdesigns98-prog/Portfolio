import * as THREE from "three";
import { gsap } from "gsap";
import { createScene, resizeRenderer } from "./scene/createScene.js";
import { createCardLoader } from "./cards/cardLoader.js";
import { createOrbitLayout } from "./cards/orbitLayout.js";
import { createHoverController } from "./interaction/hoverController.js";
import { createFocusController } from "./interaction/focusController.js";

const hero = document.querySelector("[data-float]");
const assetBase = new URL("./", document.currentScript.src);
const aboutMedia = [
  "about-01.jpg",
  "about-02.jpg",
  "about-03.jpg",
  "about-04.jpg",
  "about-05.jpg",
  "about-06.jpg",
  "about-07.jpg",
  "about-variant-1.jpg",
  "about-variant-1-2.jpg"
];
const media = [
  ...Array.from({ length: 18 }, (_, i) => ({ name: `photo-${String(i + 1).padStart(2, "0")}.jpg`, type: "image" })),
  ...[1, 2].map(i => ({ name: `motion-0${i}.mp4`, type: "video" })),
  ...aboutMedia.map(name => ({ name, type: "image" }))
];

function localMedia() {
  if (location.protocol !== "file:") return Promise.resolve({});
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = new URL("local-media.js", assetBase).href;
    script.onload = () => {
      const files = window.floatLocalMedia;
      delete window.floatLocalMedia;
      script.remove();
      resolve(files);
    };
    script.onerror = reject;
    document.head.append(script);
  });
}

function mountFloat(files) {
  const stage = hero.querySelector(".float-stage");
  const bio = hero.querySelector(".float-bio");
  const header = document.querySelector(".site-header");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const { scene, camera, renderer, controls, archiveGroup } = createScene(stage, !motion.matches);
  const canvas = renderer.domElement;
  canvas.tabIndex = 0;
  canvas.setAttribute("aria-label", "Float photography and film archive");
  controls.listenToKeyEvents(canvas);
  const lifetime = new AbortController();
  const listen = { signal: lifetime.signal };
  let frame = 0;
  let inView = false;
  let lastTime;
  let orbitTime = 0;
  let pointerStart;

  const layout = createOrbitLayout(camera, stage, bio, header);
  const cards = createCardLoader({
    renderer,
    archiveGroup,
    requestRender,
    mediaList: media.map(({ name, type }) => ({ type, url: files[name] ?? new URL(`media/${name}`, assetBase).href }))
  });
  const { allPlanes } = cards;
  const focus = createFocusController({ hero, controls, layout, motion, requestRender });
  const hover = createHoverController({
    camera, canvas, allPlanes,
    isBlocked: () => focus.selected || stage.classList.contains("is-dragging")
  });

  stage.addEventListener("pointermove", event => {
    if (pointerStart && Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) > 5) {
      pointerStart = null;
    }
    hover.onPointerMove(event);
    requestRender();
  }, listen);
  stage.addEventListener("pointerleave", () => {
    hover.clear();
    requestRender();
  }, listen);
  stage.addEventListener("pointerdown", event => {
    pointerStart = event.button === 0 && event.isPrimary
      ? { x: event.clientX, y: event.clientY }
      : null;
  }, { ...listen, capture: true });
  stage.addEventListener("pointercancel", () => { pointerStart = null; }, listen);
  stage.addEventListener("click", event => {
    const start = pointerStart;
    pointerStart = null;
    if (event.defaultPrevented || !start ||
        Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5) return;
    canvas.focus({ preventScroll: true });
    if (focus.selected) {
      focus.unfocusCard();
      return;
    }
    hover.onPointerMove(event);
    const selected = hover.getIntersectedPlane();
    if (selected) {
      hover.clear();
      focus.focusCard(selected);
    }
  }, listen);
  hero.addEventListener("keydown", event => {
    if (event.key === "Escape") focus.unfocusCard();
  }, listen);
  controls.addEventListener("start", () => stage.classList.add("is-dragging"));
  controls.addEventListener("end", () => {
    stage.classList.remove("is-dragging");
    requestRender();
  });
  controls.addEventListener("change", requestRender);

  const resize = new ResizeObserver(() => {
    resizeRenderer(camera, renderer, stage);
    layout.resize();
    requestRender();
  });
  resize.observe(stage);
  resize.observe(bio);
  resize.observe(header);
  const theme = new MutationObserver(() => {
    scene.background.set(getComputedStyle(stage).backgroundColor);
    requestRender();
  });
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  function render(time) {
    frame = 0;
    const delta = lastTime === undefined ? 0 : Math.min((time - lastTime) / 1000, .05);
    lastTime = time;
    if (!motion.matches) orbitTime += delta;
    if (!focus.selected) controls.update();
    camera.updateMatrixWorld();

    const hoverEase = 1 - Math.exp(-delta * 8);
    for (const card of allPlanes) {
      const selected = card === focus.selected;
      const hoverTarget = Number(!motion.matches && card === hover.hoveredCard);
      card.userData.hover = motion.matches ? 0 : THREE.MathUtils.lerp(card.userData.hover, hoverTarget, hoverEase);
      layout.placeCard(card, orbitTime, card.userData.hover, focus.amount, selected ? focus.amount : 0);
    }
    archiveGroup.updateMatrixWorld(true);
    hover.updateHover();
    focus.updateSpecs(hover.hoveredCard);
    renderer.render(scene, camera);
    if (!motion.matches) requestRender();
  }

  function requestRender() {
    if (inView && !document.hidden && !lifetime.signal.aborted && !frame) frame = requestAnimationFrame(render);
  }

  function updatePlayback() {
    const playing = inView && !document.hidden;
    if (playing) {
      gsap.globalTimeline.resume();
      requestRender();
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = undefined;
      gsap.globalTimeline.pause();
    }
    cards.setPlaying(playing && !motion.matches);
  }

  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    updatePlayback();
  });
  visibility.observe(hero);
  motion.addEventListener("change", () => {
    controls.enableDamping = !motion.matches;
    lastTime = undefined;
    if (motion.matches) focus.finishMotion();
    updatePlayback();
  }, listen);
  document.addEventListener("visibilitychange", updatePlayback, listen);
  window.addEventListener("pageshow", updatePlayback, listen);
  window.addEventListener("pagehide", event => {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = undefined;
    cards.setPlaying(false);
    gsap.globalTimeline.pause();
    if (event.persisted) return;
    lifetime.abort();
    visibility.disconnect();
    resize.disconnect();
    theme.disconnect();
    controls.dispose();
    cards.dispose();
    gsap.globalTimeline.clear();
    scene.traverse(object => {
      object.geometry?.dispose();
      object.material?.map?.dispose();
      object.material?.dispose();
    });
    renderer.dispose();
  }, listen);
}

if (hero) {
  localMedia().then(mountFloat).catch(error => {
    console.warn("Float could not initialize:", error);
  });
}
