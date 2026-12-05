// Grain — overlay de grain animé, à poser au-dessus d'une image ou d'une scène.
// Uniforms : uTime, uResolution, uStrength (0.02–0.06).
// Vertex attendu : varying vec2 vUv.

precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform vec2 uResolution;
uniform float uStrength;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 pixel = vUv * uResolution;
  float frame = floor(uTime * 24.0);
  float grain = hash21(pixel + frame);

  // Grain centré, très légèrement coloré pour éviter le côté numérique.
  vec3 color = vec3(grain) - 0.5;
  gl_FragColor = vec4(color * uStrength * 2.0 + 0.5, uStrength);
}
