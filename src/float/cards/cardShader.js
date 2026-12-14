import * as THREE from "three";

export function applyRoundedCorners(material, width, height) {
  const uDimensions = { value: new THREE.Vector2(width, height) };
  const uRadius = { value: Math.min(width, height) * 0.06 };
  material.userData.uDimensions = uDimensions;
  material.userData.uRadius = uRadius;

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uDimensions = uDimensions;
    shader.uniforms.uRadius = uRadius;

    shader.fragmentShader =
      `uniform vec2 uDimensions;\n` +
      `uniform float uRadius;\n` +
      `float fl_roundedBoxSDF(vec2 p, vec2 b, float r){\n` +
      `  vec2 q = abs(p) - b + vec2(r);\n` +
      `  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\n` +
      `}\n` +
      shader.fragmentShader;

    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <dithering_fragment>",
      `#include <dithering_fragment>\n` +
      `{\n` +
      `  vec2 fl_p = (vUv - 0.5) * uDimensions;\n` +
      `  float fl_sdf = fl_roundedBoxSDF(fl_p, uDimensions * 0.5, uRadius);\n` +
      `  float fl_aa = max(uDimensions.x, uDimensions.y) * 0.0035;\n` +
      `  float fl_alpha = 1.0 - smoothstep(-fl_aa, fl_aa, fl_sdf);\n` +
      `  if (fl_alpha < 0.001) discard;\n` +
      `  gl_FragColor.a *= fl_alpha;\n` +
      `}\n`
    );
  };
}
