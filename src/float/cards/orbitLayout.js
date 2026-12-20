import * as THREE from "three";

const FOCUS_DISTANCE = 38;
const { lerp, smoothstep, degToRad } = THREE.MathUtils;

export function createOrbitLayout(camera, stage, bio, header) {
  const openingDistance = camera.position.z;
  const halfFov = Math.tan(degToRad(camera.fov) / 2);
  const screen = new THREE.Vector3();
  const cameraSpace = new THREE.Vector3();
  const focusPoint = new THREE.Vector3();
  let width, height, bioBox, focusAreas, topInset;

  function resize() {
    const bounds = stage.getBoundingClientRect();
    const text = bio.getBoundingClientRect();
    ({ width, height } = bounds);
    if (!width || !height) return;

    bioBox = {
      left: text.left - bounds.left,
      right: text.right - bounds.left,
      top: text.top - bounds.top,
      bottom: text.bottom - bounds.top
    };
    const gap = 30;
    const edge = 20;
    topInset = Math.max(edge, header.getBoundingClientRect().bottom - bounds.top + 6);
    const lower = height - edge - 24;
    focusAreas = [
      [edge, topInset, bioBox.left - gap, lower],
      [bioBox.right + gap, topInset, width - edge, lower],
      [edge, topInset, width - edge, bioBox.top - gap - 24],
      [edge, bioBox.bottom + gap, width - edge, lower]
    ];
  }

  function placeCard(card, time, hover, dim, focusAmount) {
    if (!focusAreas) return;
    const { orbit } = card.userData;
    const { width: planeWidth, height: planeHeight } = card.geometry.parameters;
    const angle = orbit.phase + time * orbit.speed;
    const x = Math.cos(angle);
    const y = Math.sin(angle);
    const depth = Math.sin(angle + orbit.inclination);
    const z = depth * orbit.depth + orbit.layer;
    const halfHeight = (openingDistance - z) * halfFov;
    // Perspective and staggered orbital tilts carry the media through the foreground and background.
    card.position.set(x * orbit.radius * halfHeight * camera.aspect, y * orbit.radius * halfHeight * .90, z);
    card.quaternion.copy(camera.quaternion);
    card.rotateZ((orbit.roll + depth * .10) * (1 - focusAmount));

    const pixelsPerUnit = height / (2 * halfHeight);
    const size = orbit.size * Math.min(width * .18, height * .21) * (1 + depth * .18);
    const scale = size / (Math.max(planeWidth, planeHeight) * pixelsPerUnit) * (1 + hover * .10);
    card.scale.setScalar(scale);
    if (focusAmount) {
      let bestFit = 0;
      for (const [left, top, right, bottom] of focusAreas) {
        const fit = Math.min((right - left) / planeWidth, (bottom - top) / planeHeight,
          width * .62 / planeWidth, height * .64 / planeHeight);
        if (fit <= bestFit) continue;
        bestFit = fit;
        focusPoint.set((left + right) / width - 1, 1 - (top + bottom) / height, -1)
          .unproject(camera).sub(camera.position);
      }
      if (bestFit > 0) {
        // The point's camera-space depth is fixed regardless of its off-axis position.
        focusPoint.multiplyScalar(FOCUS_DISTANCE / camera.near).add(camera.position);
        card.position.lerp(focusPoint, focusAmount);
        card.scale.setScalar(lerp(scale, bestFit * 2 * FOCUS_DISTANCE * halfFov / height, focusAmount));
      }
    }

    cameraSpace.copy(card.position).applyMatrix4(camera.matrixWorldInverse);
    screen.copy(card.position).project(camera);
    const px = (screen.x + 1) * width / 2;
    const py = (1 - screen.y) * height / 2;
    const factor = height * card.scale.x / (4 * halfFov * Math.max(1, -cameraSpace.z));
    const roll = Math.abs((orbit.roll + depth * .10) * (1 - focusAmount));
    const halfW = factor * (planeWidth + planeHeight * roll);
    const halfH = factor * (planeHeight + planeWidth * roll);
    const bioClearance = Math.max(bioBox.left - (px + halfW), (px - halfW) - bioBox.right,
      bioBox.top - (py + halfH), (py - halfH) - bioBox.bottom);
    const edgeClearance = Math.min(px - halfW, width - px - halfW, py - halfH - topInset * .38, height - py - halfH);
    const clearance = smoothstep(bioClearance, 7, 28) * smoothstep(edgeClearance, -3, 20);
    const opacity = lerp((.64 + .23 * depth + .10 * hover) * (1 - .66 * dim), 1, focusAmount);
    card.material.opacity = cameraSpace.z < -camera.near ? clearance * opacity : 0;
  }

  function labelPosition(card, labelWidth) {
    screen.copy(card.position).project(camera);
    cameraSpace.copy(card.position).applyMatrix4(camera.matrixWorldInverse);
    const halfH = card.geometry.parameters.height * card.scale.x * height / (-cameraSpace.z * 4 * halfFov);
    const halfLabel = labelWidth / 2;
    const x = THREE.MathUtils.clamp((screen.x + 1) * width / 2, halfLabel + 6, width - halfLabel - 6);
    const y = (1 - screen.y) * height / 2 + halfH + 9;
    if (y + 20 > height || (x + halfLabel > bioBox.left - 6 && x - halfLabel < bioBox.right + 6 &&
        y + 20 > bioBox.top - 6 && y < bioBox.bottom + 6)) return null;
    return { x, y };
  }

  return { resize, placeCard, labelPosition };
}
