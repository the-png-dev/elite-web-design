// Flow — fond plein écran organique, lent, sans texture.
// Uniforms : uTime, uResolution, uColorA, uColorB, uColorC, uIntensity, uMouse.
// Vertex attendu : varying vec2 vUv.

precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uIntensity;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  mat2 rotation = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p = rotation * p * 2.02;
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = vUv;
  vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
  vec2 p = uv * aspect;

  float t = uTime * 0.06;
  vec2 mouse = uMouse * 0.18;

  float n1 = fbm(p * 1.6 + vec2(t, -t * 0.7) + mouse);
  float n2 = fbm(p * 3.1 - vec2(t * 0.6, t) - mouse * 0.5);
  float n = smoothstep(0.18, 0.9, n1 * 0.72 + n2 * 0.28);

  vec3 color = mix(uColorA, uColorB, n);
  color = mix(color, uColorC, smoothstep(0.55, 1.0, n2) * 0.55);

  float vignette = smoothstep(1.25, 0.25, length((uv - 0.5) * vec2(1.0, 1.15)));
  color *= mix(0.72, 1.0, vignette);

  // Dithering : évite le banding sur les grands dégradés.
  float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
  color += dither * 2.0;

  gl_FragColor = vec4(color * uIntensity, 1.0);
}
