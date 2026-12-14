import { MathUtils, Vector3 } from "three";
import { CSS3DObject, CSS3DRenderer } from "three/examples/jsm/renderers/CSS3DRenderer.js";
import { gsap } from "gsap";

export function createBioCard({ element, hero, stage, scene, camera, controls, motionEnabled }) {
  const renderer = new CSS3DRenderer();
  renderer.domElement.className = "float-css-layer";
  const object = new CSS3DObject(element);
  element.style.userSelect = "text";
  object.position.z = 6;
  scene.add(object);
  stage.append(renderer.domElement);
  let savedView;
  let tween;

  function layout() {
    const { clientWidth: width, clientHeight: height } = stage;
    if (!width || !height) return;
    renderer.setSize(width, height);
    const unitsPerPixel = 2 * Math.tan(MathUtils.degToRad(camera.fov / 2)) * (70 - object.position.z) / height;
    const fit = Math.min(1, height * .82 / element.offsetHeight);
    const openingCenter = Math.max(width * .26, element.offsetWidth * fit / 2 + 18);
    object.scale.setScalar(unitsPerPixel * fit);
    object.position.x = (openingCenter - width / 2) * unitsPerPixel;
  }

  function frame(position, target) {
    tween?.kill();
    controls.enabled = false;
    tween = gsap.timeline({
      defaults: { duration: motionEnabled ? .85 : 0, ease: "power3.inOut" },
      onUpdate: () => controls.update(),
      onComplete: () => { controls.enabled = true; }
    });
    tween.to(camera.position, { x: position.x, y: position.y, z: position.z }, 0);
    tween.to(controls.target, { x: target.x, y: target.y, z: target.z }, 0);
  }

  function toggleFocus() {
    if (savedView) {
      resetFocus();
      return;
    }
    savedView = { position: camera.position.clone(), target: controls.target.clone() };
    const target = object.getWorldPosition(new Vector3());
    const viewHeight = Math.max(element.offsetHeight / .76, element.offsetWidth / (camera.aspect * .86)) * object.scale.x;
    const distance = MathUtils.clamp(viewHeight / (2 * Math.tan(MathUtils.degToRad(camera.fov / 2))), controls.minDistance, 70);
    const position = target.clone().add(new Vector3(0, 0, distance));
    hero.classList.add("is-bio-focused");
    frame(position, target);
  }

  function resetFocus() {
    if (!savedView) return;
    frame(savedView.position, savedView.target);
    clearFocus();
  }

  function clearFocus() {
    savedView = null;
    hero.classList.remove("is-bio-focused");
  }

  layout();
  return {
    layout,
    toggleFocus,
    resetFocus,
    clearFocus,
    isTweening: () => Boolean(tween?.isActive()),
    render: () => renderer.render(scene, camera),
    dispose() {
      tween?.kill();
      scene.remove(object);
      renderer.domElement.remove();
    }
  };
}
