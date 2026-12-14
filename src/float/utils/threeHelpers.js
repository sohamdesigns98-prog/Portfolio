/** Reparent while preserving world transform. */
export function reparentPreserveWorld(object, newParent) {
  const worldMatrix = object.matrixWorld.clone();
  if (object.parent) object.parent.remove(object);
  newParent.add(object);
  object.matrix.copy(worldMatrix);
  object.matrix.decompose(object.position, object.quaternion, object.scale);
  object.updateMatrixWorld(true);
}

export function expSmoothing(current, target, speed, dt) {
  const t = 1 - Math.exp(-speed * dt);
  return current + (target - current) * t;
}

export function expSmoothingVec3(current, target, speed, dt, out) {
  out.x = expSmoothing(current.x, target.x, speed, dt);
  out.y = expSmoothing(current.y, target.y, speed, dt);
  out.z = expSmoothing(current.z, target.z, speed, dt);
  return out;
}
