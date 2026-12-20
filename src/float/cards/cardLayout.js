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
