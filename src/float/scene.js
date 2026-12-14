import * as THREE from "three";
import { gsap } from "gsap";
import { createScene, resizeRenderer } from "./scene/createScene.js";
import { createCardLoader } from "./cards/cardLoader.js";
import { createHoverController } from "./interaction/hoverController.js";
import { createFocusController } from "./interaction/focusController.js";
import { createBioCard } from "./scene/bioCard.js";

const hero = document.querySelector("[data-float]");
const assetBase = new URL("./", document.currentScript.src);
const media = [
  ...Array.from({ length: 18 }, (_, i) => ({ name: `photo-${String(i + 1).padStart(2, "0")}.jpg`, type: "image" })),
  ...[1, 2].map(i => ({ name: `motion-0${i}.mp4`, type: "video" }))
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
  const motionEnabled = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { scene, camera, renderer, controls, archiveGroup } = createScene(stage);
  const canvas = renderer.domElement;
  canvas.tabIndex = 0;
  canvas.setAttribute("aria-label", "Float photography and film archive");
  controls.listenToKeyEvents(canvas);
  const lifetime = new AbortController();
  const listen = { signal: lifetime.signal };
  const bioCard = createBioCard({ element: bio, hero, stage, scene, camera, controls, motionEnabled });
  hero.classList.add("is-mounted");

  const cards = createCardLoader({
    renderer,
    archiveGroup,
    motionEnabled,
    mediaList: media.map(({ name, type }) => ({ type, url: files[name] ?? new URL(`media/${name}`, assetBase).href })),
    placeCard(point, index) {
      // Keep the seeded depth and stagger the archive toward the right of the opener.
      const halfHeight = (70 - point.z) * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
      const halfWidth = halfHeight * camera.aspect;
      if (stage.clientWidth < 680) {
        const row = Math.floor(index / 5);
        const direction = row < 2 ? 1 : -1;
        return {
          x: ((index % 5 - 2) * 0.38 + (row % 2 ? 0.1 : 0)) * halfWidth,
          y: direction * (row % 2 ? 0.87 : 0.67) * halfHeight,
          z: point.z,
          maxWidth: halfWidth * 0.34
        };
      }
      return { ...point, x: point.x * .84 + halfWidth * .17 };
    }
  });
  const { allPlanes } = cards;
  const focus = createFocusController({ scene, camera, controls, archiveGroup, allPlanes, hero, bio, motionEnabled });
  const hover = createHoverController({
    camera, canvas, allPlanes,
    isBlocked: () => focus.isFocused() || bioCard.isTweening() || stage.classList.contains("is-dragging"),
    onHover: card => focus.showHoverSpecs(card)
  });

  const mouse = new THREE.Vector2();
  const appliedParallax = new THREE.Vector3();
  const targetParallax = new THREE.Vector3();
  let pointerStart;
  let frame = 0;
  let inView = false;

  function onPointerMove(event) {
    if (bio.contains(event.target)) {
      hover.clear();
      mouse.set(0, 0);
      return;
    }
    hover.onPointerMove(event);
    const bounds = canvas.getBoundingClientRect();
    mouse.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    mouse.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
  }

  stage.addEventListener("pointermove", onPointerMove, listen);
  stage.addEventListener("pointerleave", () => {
    mouse.set(0, 0);
    hover.clear();
  }, listen);
  stage.addEventListener("pointerdown", event => {
    pointerStart = event.button === 0 && event.isPrimary && !event.target.closest("a")
      ? { x: event.clientX, y: event.clientY, fromBio: bio.contains(event.target) }
      : null;
  }, { ...listen, capture: true });
  bio.addEventListener("pointerdown", event => {
    if (event.target.closest("a")) event.stopPropagation();
  }, listen);
  stage.addEventListener("pointercancel", () => { pointerStart = null; }, listen);
  stage.addEventListener("click", event => {
    const start = pointerStart;
    pointerStart = null;
    if (event.defaultPrevented || event.target.closest("a") || !start ||
        Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5) return;
    if (start.fromBio) {
      bio.focus({ preventScroll: true });
      bioCard.toggleFocus();
      return;
    }
    canvas.focus({ preventScroll: true });
    hover.onPointerMove(event);
    const selected = hover.getIntersectedPlane();
    if (selected) {
      hover.clear();
      bioCard.clearFocus();
      focus.focusCard(selected);
    }
    else if (focus.isFocused()) focus.unfocusCard();
  }, listen);
  hero.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      if (focus.isFocused()) focus.unfocusCard();
      else bioCard.resetFocus();
    }
    if (event.target === bio && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      bioCard.toggleFocus();
    }
  }, listen);
  controls.addEventListener("start", () => stage.classList.add("is-dragging"));
  controls.addEventListener("end", () => stage.classList.remove("is-dragging"));

  const resize = new ResizeObserver(() => {
    resizeRenderer(camera, renderer, stage);
    bioCard.layout();
    hover.clear();
    cards.relayout();
    focus.onResize();
    renderer.render(scene, camera);
    bioCard.render();
  });
  resize.observe(stage);
  const theme = new MutationObserver(() => {
    scene.background.set(getComputedStyle(stage).backgroundColor);
    scene.fog.color.copy(scene.background);
  });
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  function animate() {
    if (!focus.isFocused() && !bioCard.isTweening()) {
      camera.position.sub(appliedParallax);
      controls.update();
      targetParallax.set(mouse.x * 1.25, mouse.y * 0.8, 0);
      if (motionEnabled) appliedParallax.lerp(targetParallax, 0.035);
      camera.position.add(appliedParallax);
      if (motionEnabled) archiveGroup.rotation.y += 0.00012;
      hover.invalidatePointer();
      hover.updateHover();
    } else if (focus.isFocused()) focus.updateFocusSpecsPosition();
    renderer.render(scene, camera);
    bioCard.render();
    frame = requestAnimationFrame(animate);
  }

  function updatePlayback() {
    if (inView && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(animate);
      gsap.globalTimeline.resume();
      cards.setPlaying(motionEnabled);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      gsap.globalTimeline.pause();
      cards.setPlaying(false);
    }
  }

  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    updatePlayback();
  });
  visibility.observe(hero);
  document.addEventListener("visibilitychange", updatePlayback, listen);
  window.addEventListener("pageshow", updatePlayback, listen);
  window.addEventListener("pagehide", event => {
    cancelAnimationFrame(frame);
    frame = 0;
    cards.setPlaying(false);
    gsap.globalTimeline.pause();
    if (event.persisted) return;
    lifetime.abort();
    visibility.disconnect();
    resize.disconnect();
    theme.disconnect();
    controls.dispose();
    bioCard.dispose();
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
