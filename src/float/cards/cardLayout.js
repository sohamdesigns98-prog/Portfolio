import { randomBetween } from "../utils/random.js";

export function getArchivePosition(random, index, total) {
  const columns = Math.max(3, Math.ceil(Math.sqrt(total * 1.55)));
  const rows = Math.ceil(total / columns);
  const column = index % columns;
  const row = Math.floor(index / columns);
  const depthLayer = (column * 3 + row * 7) % 10;
  const x = (column - (columns - 1) / 2) * 24 + randomBetween(random, -5.5, 5.5);
  const y = ((rows - 1) / 2 - row) * 18 + randomBetween(random, -4.8, 4.8);
  const z = -86 + depthLayer * 9.5 + randomBetween(random, -4, 4);
  return { x, y, z };
}

export function generateCameraSpecs(random) {
  const pick = (arr) => arr[Math.floor(random() * arr.length)];
  return {
    aperture: pick(["1.4", "1.8", "2.0", "2.8", "4.0", "5.6"]),
    shutter: pick(["1/60", "1/125", "1/250", "1/500", "1/1000", "1/2000"]),
    iso: pick([100, 200, 400, 800, 1600, 3200]),
    focal: pick([24, 28, 35, 50, 85, 135])
  };
}

export function formatCameraSpecs(specs) {
  if (!specs) return "";
  return `f/${specs.aperture}   ${specs.shutter}s   ISO ${specs.iso}   ${specs.focal}mm`;
}
