import * as THREE from "three";

export function createHoverController({ camera, canvas, allPlanes, isBlocked }) {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(8, 8);
  const hitCards = [];
  const hits = [];
  let hoveredCard = null;

  function getIntersectedPlane() {
    if (Math.abs(pointer.x) > 1 || Math.abs(pointer.y) > 1) return null;
    hitCards.length = 0;
    hits.length = 0;
    for (const card of allPlanes) {
      if (card.material.opacity > .26) hitCards.push(card);
    }
    raycaster.setFromCamera(pointer, camera);
    raycaster.intersectObjects(hitCards, false, hits);
    return hits[0]?.object ?? null;
  }

  function setHovered(card) {
    if (hoveredCard === card) return;
    hoveredCard = card;
    canvas.classList.toggle("is-hovering", Boolean(card));
  }

  return {
    get hoveredCard() { return hoveredCard; },
    getIntersectedPlane,
    onPointerMove(event) {
      const { left, top, width, height } = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - left) / width) * 2 - 1;
      pointer.y = 1 - ((event.clientY - top) / height) * 2;
    },
    updateHover() { setHovered(isBlocked() ? null : getIntersectedPlane()); },
    clear() {
      pointer.set(8, 8);
      setHovered(null);
    }
  };
}
