import { oceanScale } from '../world/water';
import { fitZoom } from '../effects/pixelPass';
import { OrthographicCamera, Vector3, MathUtils } from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CELL_H } from '../engine/core/grid';
import type { TownView } from '../engine/render';
import { transformPoint } from '../engine/core/mat4';
import { siteFrame, sites, radii, chapters, type Chapter } from './islands';

export function controller(
  view: TownView,
  togglePrototype: () => void,
  visible: readonly number[],
  select?: (chapter: Chapter) => void,
) {
  const canvas = view.canvas;
  // OrbitControls owns the input pose. TownView still draws every pass.
  const camera = new OrthographicCamera(-24, 24, 24, -24, 0.1, 400);
  const controls = new OrbitControls(camera, canvas);
  controls.dampingFactor = 0.095;
  controls.rotateSpeed = 0.62;
  controls.zoomToCursor = true;
  controls.screenSpacePanning = false;
  controls.minPolarAngle = MathUtils.degToRad(15);
  controls.maxPolarAngle = MathUtils.degToRad(69);
  const center = new Vector3(24, 2.6, 24);
  const landingOffset = new Vector3(-81, 62, 112);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const syncDamping = () => { controls.enableDamping = !reduce.matches; };
  syncDamping();
  reduce.addEventListener('change', syncDamping);
  // A gesture takes ownership from a chapter glide until the next explicit selection.
  const interrupt = () => { flight = undefined; };
  controls.addEventListener('start', interrupt);
  let flight: {
    start: number;
    position: Vector3;
    target: Vector3;
    zoom: number;
    chapter?: Chapter;
  } | undefined;
  let fit = 1;
  function reset() {
    flight = undefined;
    // Consume any residual pan or orbit inertia before restoring the landing pose.
    controls.enableDamping = false;
    controls.update();
    syncDamping();
    controls.target.copy(center);
    camera.position.copy(center).add(landingOffset);
    camera.zoom = fit;
    camera.updateProjectionMatrix();
    controls.update();
  }
  function focus(chapter?: Chapter) {
    controls.enableDamping = false;
    controls.update();
    syncDamping();
    flight = {
      start: performance.now(),
      position: camera.position.clone(),
      target: controls.target.clone(),
      zoom: camera.zoom,
      chapter,
    };
    if (reduce.matches) updateFlight(performance.now());
  }
  const destination = new Vector3();
  const eye = new Vector3();
  function updateFlight(now: number) {
    if (!flight) return;
    const progress = reduce.matches ? 1 : Math.min(1, (now - flight.start) / 820);
    const ease = progress * progress * (3 - 2 * progress);
    const index = flight.chapter ? chapters.indexOf(flight.chapter) : -1;
    if (index === -1) destination.copy(center);
    else destination.set(sites[index][0], center.y, sites[index][1]);
    const zoom = index === -1 ? fit : Math.min(3.2, fit * 2.85);
    controls.target.lerpVectors(flight.target, destination, ease);
    eye.copy(destination).add(landingOffset);
    camera.position.lerpVectors(flight.position, eye, ease);
    camera.zoom = MathUtils.lerp(flight.zoom, zoom, ease);
    camera.updateProjectionMatrix();
    if (progress === 1) flight = undefined;
  }
  function resize() {
    const w = Math.max(1, canvas.clientWidth),
      h = Math.max(1, canvas.clientHeight);
    view.resize(w, h);
    const aspect = w / h;
    camera.right = 24 * aspect;
    camera.left = -camera.right;
    const prev = fit;
    fit = fitZoom(aspect) / oceanScale;
    controls.minZoom = fit;
    controls.maxZoom = 5;
    camera.zoom *= fit / prev;
    if (flight) flight.zoom *= fit / prev;
    camera.updateProjectionMatrix();
  }
  resize();
  reset();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  canvas.ondblclick = reset;
  const kiosk = transformPoint(siteFrame(3), [1.7, 1.92, 2.26]);
  function hit(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) * canvas.clientWidth) / rect.width;
    const y = ((e.clientY - rect.top) * canvas.clientHeight) / rect.height;
    const [kx, ky] = view.worldToScreen(kiosk);
    if (visible[3] >= .2 && Math.hypot(kx - x, ky - y) < Math.max(11, (camera.zoom * canvas.clientHeight) / 58))
      return 'kiosk';
    if (!select) return;
    const { origin, dir } = view.screenToRay(x, y);
    // Intersect the shore plane first, then the narrower elevated landmarks.
    for (const height of [1.6, 4, 7, 10, 13]) {
      const t = (height - origin[1]) / dir[1];
      const index = sites.findIndex(
        ([cx, cz], i) =>
          visible[i] >= .2 &&
          height <= [7, 13, 10, 13][i] &&
          Math.hypot(origin[0] + t * dir[0] - cx, origin[2] + t * dir[2] - cz) <
            radii[i] * (height < 2 ? 1 : height < 8 ? 0.72 : 0.38),
      );
      if (index >= 0) return chapters[index];
    }
  }
  let down: PointerEvent | undefined;
  canvas.onpointerdown = (e) => {
    down = e.isPrimary && e.button === 0 ? e : undefined;
  };
  canvas.onpointercancel = () => {
    down = undefined;
  };
  canvas.onpointermove = (e) => {
    if (down && Math.hypot(e.clientX - down.clientX, e.clientY - down.clientY) >= 5) down = undefined;
    canvas.style.cursor = e.buttons ? 'grabbing' : hit(e) ? 'pointer' : 'grab';
  };
  canvas.onpointerup = (e) => {
    const tap =
      down &&
      e.pointerId === down.pointerId &&
      e.button === 0 &&
      Math.hypot(e.clientX - down.clientX, e.clientY - down.clientY) < 5;
    down = undefined;
    const result = hit(e);
    canvas.style.cursor = result ? 'pointer' : 'grab';
    if (!tap) return;
    if (result === 'kiosk') togglePrototype();
    else if (result) select?.(result);
  };
  const delta = new Vector3();
  const getCameraPose = () => ({
    position: camera.position.toArray(),
    target: controls.target.toArray(),
    zoom: camera.zoom,
  });
  return {
    reset,
    getCameraPose,
    focus,
    dispose() {
      observer.disconnect();
      reduce.removeEventListener('change', syncDamping);
      controls.removeEventListener('start', interrupt);
      controls.dispose();
      canvas.ondblclick =
        canvas.onpointerdown =
        canvas.onpointermove =
        canvas.onpointerup =
        canvas.onpointercancel =
          null;
    },
    update: (now: number) => {
      updateFlight(now);
      controls.update();
      const target = controls.target;
      delta.copy(target);
      // Center the whole map at the zoom floor. Allow more pan as details fill the viewport.
      const reach = 22 * MathUtils.smoothstep(camera.zoom / fit, 1, 2.4);
      target.x = MathUtils.clamp(target.x, center.x - reach, center.x + reach);
      target.z = MathUtils.clamp(target.z, center.z - reach, center.z + reach);
      target.y = center.y;
      camera.position.sub(delta.sub(target));
      view.setCamera({
        yaw: MathUtils.radToDeg(controls.getAzimuthalAngle()),
        pitch: 90 - MathUtils.radToDeg(controls.getPolarAngle()),
        zoom: camera.zoom,
        target: [target.x, target.y / CELL_H, target.z],
      });
    },
  };
}
