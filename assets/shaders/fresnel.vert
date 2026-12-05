// Fresnel — vertex shader.
// Attend une géométrie avec des normales. Uniforms : uTime, uAmplitude.

varying vec3 vNormal;
varying vec3 vView;
varying vec2 vUv;

uniform float uTime;
uniform float uAmplitude;

void main() {
  vUv = uv;

  vec3 transformed = position;
  transformed += normal * sin(position.y * 4.0 + uTime) * uAmplitude;

  vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
  vNormal = normalize(mat3(modelMatrix) * normal);
  vView = normalize(cameraPosition - worldPosition.xyz);

  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
