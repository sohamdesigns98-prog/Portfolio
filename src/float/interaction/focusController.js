import { gsap } from "gsap";
import * as THREE from "three";

import { reparentPreserveWorld } from "../utils/threeHelpers.js";
import { formatCameraSpecs } from "../cards/cardLayout.js";
import { pauseCardFloat, restartCardFloat } from "../cards/cardAnimation.js";
import { CARD_MOTION } from "../utils/animation.js";

const FOCUS_DISTANCE = 38;
const FOCUS_HEIGHT_RATIO = 0.52;
const SPEC_BELOW_GAP = 6;
const SPEC_TARGET_OPACITY = 0.68;

export function createFocusController({
  scene,
  camera,
  controls,
  archiveGroup,
  allPlanes,
  hero,
  bio,
  motionEnabled
}) {
  let focusedCard = null;
  let focusSaved = null;
  let focusSpecsReady = false;
  let returning = false;
  const focusScratch = new THREE.Vector3();
  const focusSpecsAnchor = hero.querySelector("#focusSpecsAnchor");
  const focusSpecsEl = hero.querySelector("#focusSpecs");

  function isFocused() {
    return focusedCard !== null;
  }

  function getFocusTargetHeight(card) {
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const visibleHeight = 2 * Math.tan(vFov / 2) * FOCUS_DISTANCE;
    const { width, height } = card.geometry.parameters;
    return Math.min(visibleHeight * FOCUS_HEIGHT_RATIO, visibleHeight * camera.aspect * .82 * height / width);
  }

  function getFocusWorldPosition(out) {
    camera.getWorldDirection(focusScratch);
    return out.copy(camera.position).add(focusScratch.multiplyScalar(FOCUS_DISTANCE));
  }

  function getFocusWorldQuaternion(out, pos) {
    const helper = new THREE.Object3D();
    helper.position.copy(pos);
    helper.lookAt(camera.position);
    helper.rotateY(Math.PI);
    return out.copy(helper.quaternion);
  }

  function dimBackgroundCards(activeCard) {
    allPlanes.forEach((plane) => {
      if (plane === activeCard) return;
      gsap.to(plane.material, { opacity: 0.28, duration: 0.55, ease: "power2.out" });
    });
  }

  function restoreBackgroundCards() {
    allPlanes.forEach((plane) => {
      gsap.to(plane.material, { opacity: 1, duration: 0.55, ease: "power2.out" });
    });
  }

  function getSpecsScreenPosition(card) {
    card.getWorldPosition(focusScratch);
    focusScratch.project(camera);
    const x = (focusScratch.x * 0.5 + 0.5) * hero.clientWidth;
    const centerY = (-focusScratch.y * 0.5 + 0.5) * hero.clientHeight;
    const distance = card.getWorldPosition(new THREE.Vector3()).distanceTo(camera.position);
    const worldHeight = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * distance;
    const halfScreenH = card.geometry.parameters.height * card.scale.y / worldHeight * hero.clientHeight / 2;
    return {
      x: THREE.MathUtils.clamp(x, 115, hero.clientWidth - 115),
      y: THREE.MathUtils.clamp(centerY + halfScreenH + SPEC_BELOW_GAP, 10, hero.clientHeight - 24)
    };
  }

  function updateFocusSpecsPosition() {
    if (!focusedCard || !focusSpecsAnchor || !focusSpecsReady) return;
    const { x, y } = getSpecsScreenPosition(focusedCard);
    gsap.set(focusSpecsAnchor, { left: x, top: y, xPercent: -50 });
  }

  function showFocusSpecs(card) {
    if (!focusSpecsEl || !focusSpecsAnchor) return;
    gsap.killTweensOf(focusSpecsEl);
    gsap.killTweensOf(focusSpecsAnchor);
    focusSpecsEl.textContent = formatCameraSpecs(card.userData.specs);
    focusSpecsAnchor.setAttribute("aria-hidden", "false");
    updateFocusSpecsPosition();
    gsap.set(focusSpecsEl, { opacity: 0 });
    gsap.set(focusSpecsAnchor, { clipPath: "inset(0 0 100% 0)" });
    gsap.to(focusSpecsAnchor, { clipPath: "inset(0 0 0 0)", duration: 0.55, ease: "power3.out" });
    gsap.to(focusSpecsEl, { opacity: SPEC_TARGET_OPACITY, duration: 0.85, delay: 0.08, ease: "sine.out" });
  }

  function hideFocusSpecs() {
    if (!focusSpecsEl || !focusSpecsAnchor) return;
    focusSpecsReady = false;
    gsap.killTweensOf(focusSpecsEl);
    gsap.killTweensOf(focusSpecsAnchor);
    gsap.to(focusSpecsEl, { opacity: 0, duration: 0.4, ease: "sine.in" });
    gsap.to(focusSpecsAnchor, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.36,
      ease: "power2.in",
      onComplete: () => {
        focusSpecsAnchor.setAttribute("aria-hidden", "true");
        gsap.set(focusSpecsAnchor, { clipPath: "inset(0 0 0 0)" });
      }
    });
  }

  function focusCard(card) {
    if (!card || returning) return;
    if (focusedCard === card) {
      unfocusCard();
      return;
    }
    if (focusedCard) {
      unfocusCard();
      return;
    }

    pauseCardFloat(card);
    gsap.killTweensOf(card.position);
    gsap.killTweensOf(card.rotation);
    gsap.killTweensOf(card.scale);
    gsap.killTweensOf(card.quaternion);
    gsap.killTweensOf(card.material);

    focusSaved = {
      parent: card.parent,
      target: controls.target.clone()
    };

    reparentPreserveWorld(card, scene);

    const targetPos = getFocusWorldPosition(new THREE.Vector3());
    const targetQuat = getFocusWorldQuaternion(new THREE.Quaternion(), targetPos);
    const targetScale = getFocusTargetHeight(card) / card.geometry.parameters.height;

    focusedCard = card;
    focusSpecsReady = false;
    hero.classList.add("is-focused");
    bio.inert = true;
    controls.enabled = false;
    dimBackgroundCards(card);

    gsap.to(card.position, { x: targetPos.x, y: targetPos.y, z: targetPos.z, duration: CARD_MOTION.focusDuration, ease: CARD_MOTION.focusEase });
    gsap.to(card.quaternion, { x: targetQuat.x, y: targetQuat.y, z: targetQuat.z, w: targetQuat.w, duration: CARD_MOTION.focusDuration, ease: CARD_MOTION.focusEase });
    gsap.fromTo(card.scale, { x: targetScale * 0.88, y: targetScale * 0.88, z: targetScale * 0.88 }, { x: targetScale, y: targetScale, z: targetScale, duration: CARD_MOTION.focusDuration, ease: CARD_MOTION.focusEase });
    gsap.fromTo(card.material, { opacity: 0.82 }, { opacity: 1, duration: 0.5, ease: "power2.out" });
    gsap.to(controls.target, {
      x: targetPos.x, y: targetPos.y, z: targetPos.z,
      duration: CARD_MOTION.focusDuration,
      ease: CARD_MOTION.focusEase,
      onUpdate: () => controls.update()
    });

    gsap.delayedCall(CARD_MOTION.focusDuration, () => {
      if (focusedCard !== card) return;
      focusSpecsReady = true;
      showFocusSpecs(card);
    });
  }

  function unfocusCard() {
    if (!focusedCard || !focusSaved) return;

    const card = focusedCard;
    const home = card.userData.homePosition;
    const homeRot = card.userData.homeRotation;
    const baseScale = card.userData.baseScale ?? 1;

    hideFocusSpecs();
    restoreBackgroundCards();
    hero.classList.remove("is-focused");
    bio.inert = false;
    controls.enabled = true;
    focusedCard = null;
    returning = true;

    gsap.killTweensOf(card.position);
    gsap.killTweensOf(card.rotation);
    gsap.killTweensOf(card.scale);
    gsap.killTweensOf(card.quaternion);
    gsap.killTweensOf(card.material);

    const homeWorld = new THREE.Vector3(home.x, home.y, home.z);
    archiveGroup.updateMatrixWorld(true);
    archiveGroup.localToWorld(homeWorld);

    const finishRestore = () => {
      reparentPreserveWorld(card, focusSaved.parent ?? archiveGroup);
      card.position.set(home.x, home.y, home.z);
      card.rotation.set(homeRot.x, homeRot.y, homeRot.z);
      card.scale.setScalar(baseScale);
      card.material.opacity = 1;
      if (motionEnabled) restartCardFloat(card);
      const { target } = focusSaved;
      focusSaved = null;
      returning = false;
      gsap.to(controls.target, {
        x: target.x,
        y: target.y,
        z: target.z,
        duration: 0.85,
        ease: "power3.inOut",
        onUpdate: () => controls.update()
      });
    };

    gsap.to(card.position, { x: homeWorld.x, y: homeWorld.y, z: homeWorld.z, duration: CARD_MOTION.unfocusDuration, ease: CARD_MOTION.unfocusEase, onComplete: finishRestore });
    gsap.to(card.rotation, { x: homeRot.x, y: homeRot.y, z: homeRot.z, duration: CARD_MOTION.unfocusDuration, ease: CARD_MOTION.unfocusEase });
    gsap.to(card.scale, { x: baseScale, y: baseScale, z: baseScale, duration: CARD_MOTION.unfocusDuration, ease: CARD_MOTION.unfocusEase });
  }

  return {
    isFocused,
    focusCard,
    unfocusCard,
    updateFocusSpecsPosition,
    showHoverSpecs(card) {
      if (focusedCard || returning) return;
      focusSpecsAnchor.setAttribute("aria-hidden", String(!card));
      if (!card) return;
      const { x, y } = getSpecsScreenPosition(card);
      focusSpecsEl.textContent = formatCameraSpecs(card.userData.specs);
      gsap.set(focusSpecsAnchor, { left: x, top: y, xPercent: -50, clipPath: "inset(0)" });
      gsap.set(focusSpecsEl, { opacity: SPEC_TARGET_OPACITY });
    },
    onResize: () => {
      if (focusSpecsReady) updateFocusSpecsPosition();
    }
  };
}
