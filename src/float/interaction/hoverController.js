import { gsap } from "gsap";
import * as THREE from "three";

import { CARD_MOTION } from "../utils/animation.js";

export function createHoverController({ camera, canvas, allPlanes, isBlocked, onHover }) {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(8, 8);
  let hoveredCard = null;
  let pointerDirty = true;
  let cachedIntersectedPlane = null;

  function getIntersectedPlane() {
    if (!pointerDirty) return cachedIntersectedPlane;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(allPlanes, false);
    cachedIntersectedPlane = hits.length ? hits[0].object : null;
    pointerDirty = false;
    return cachedIntersectedPlane;
  }

  function setHovered(nextCard) {
    if (isBlocked?.()) nextCard = null;
    if (hoveredCard === nextCard) return;

    if (hoveredCard) {
      const base = hoveredCard.userData.baseScale;
      gsap.to(hoveredCard.scale, { x: base, y: base, z: base, duration: CARD_MOTION.hoverDuration, ease: CARD_MOTION.hoverEase });
      gsap.to(hoveredCard.position, { z: hoveredCard.userData.baseZ, duration: CARD_MOTION.hoverDuration, ease: CARD_MOTION.hoverEase });
      gsap.to(hoveredCard.material, { opacity: 1, duration: 0.45, ease: "power2.out" });
    }

    hoveredCard = nextCard;
    canvas.classList.toggle("is-hovering", Boolean(hoveredCard));
    onHover(hoveredCard);

    if (hoveredCard) {
      const hoverScale = hoveredCard.userData.baseScale * 1.08;
      gsap.to(hoveredCard.scale, { x: hoverScale, y: hoverScale, z: hoverScale, duration: CARD_MOTION.hoverDuration, ease: CARD_MOTION.hoverEase });
      gsap.to(hoveredCard.position, { z: hoveredCard.userData.baseZ + 3, duration: CARD_MOTION.hoverDuration, ease: CARD_MOTION.hoverEase });
      gsap.to(hoveredCard.material, { opacity: 0.96, duration: 0.45, ease: "power2.out" });
    }
  }

  function onPointerMove(event) {
    const { left, top, width, height } = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - left) / width) * 2 - 1;
    pointer.y = -((event.clientY - top) / height) * 2 + 1;
    pointerDirty = true;
  }

  function updateHover() {
    if (isBlocked?.()) {
      if (hoveredCard) setHovered(null);
      return;
    }
    setHovered(getIntersectedPlane());
  }

  function invalidatePointer() {
    pointerDirty = true;
  }

  return {
    get hoveredCard() {
      return hoveredCard;
    },
    setHovered,
    onPointerMove,
    updateHover,
    clear() {
      pointer.set(8, 8);
      pointerDirty = true;
      setHovered(null);
    },
    invalidatePointer,
    getIntersectedPlane
  };
}
