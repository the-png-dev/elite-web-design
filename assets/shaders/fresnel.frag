// Fresnel — rim light sur les bords, cœur sombre.
// Uniforms : uColor, uPower, uIntensity, uTime.
// Vertex attendu : vNormal, vView, vUv (voir fresnel.vert).

precision highp float;

varying vec3 vNormal;
varying vec3 vView;
varying vec2 vUv;

uniform vec3 uColor;
uniform float uPower;
uniform float uIntensity;
uniform float uTime;

void main() {
  float fresnel = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vView)), 0.0, 1.0), uPower);
  float pulse = 0.92 + 0.08 * sin(uTime * 1.4);

  vec3 color = uColor * fresnel * uIntensity * pulse;
  color += uColor * 0.02;

  gl_FragColor = vec4(color, 1.0);
}
