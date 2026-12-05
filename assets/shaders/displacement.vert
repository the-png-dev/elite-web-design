// Displacement — ondulation de surface sans toucher à la géométrie CPU.
// Uniforms : uTime, uAmplitude, uFrequency.
// Idéal sur un plan subdivisé, une sphère ou un ruban.

varying vec2 vUv;
varying float vElevation;
varying vec3 vNormal;

uniform float uTime;
uniform float uAmplitude;
uniform float uFrequency;

void main() {
  vUv = uv;

  vec3 displaced = position;
  float waveA = sin(position.x * uFrequency + uTime) * 0.5;
  float waveB = cos(position.y * uFrequency * 0.8 - uTime * 0.7) * 0.5;
  float wave = (waveA + waveB) * uAmplitude;

  displaced += normal * wave;

  vElevation = wave;
  vNormal = normalize(normalMatrix * normal);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
}
