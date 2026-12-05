# Shaders GLSL de référence

Fragments et vertex shaders prêts à adapter. Ils supposent un `varying vec2 vUv` fourni par le vertex shader.

| Fichier | Type | Uniforms | Usage |
|---|---|---|---|
| `flow.frag` | fragment | `uTime`, `uResolution`, `uMouse`, `uColorA/B/C`, `uIntensity` | Fond plein écran organique, hero |
| `grain.frag` | fragment | `uTime`, `uResolution`, `uStrength` | Overlay grain, postprocess |
| `fresnel.vert` | vertex | `uTime`, `uAmplitude` | Rim light, surface qui respire |
| `fresnel.frag` | fragment | `uColor`, `uPower`, `uIntensity`, `uTime` | Bord lumineux, matériau |
| `displacement.vert` | vertex | `uTime`, `uAmplitude`, `uFrequency` | Ondulation de plan/sphère |
| `noise.glsl` | include | — | Value noise + fbm |

## Vertex shader plein écran

```glsl
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
```

## Bonnes pratiques

- `precision highp float` en fragment, `mediump` si le mobile chauffe.
- Le temps est en secondes ; normalise-le (`uTime * 0.06`).
- Compile au chargement, pas au premier scroll.
- Fallback CSS si la compilation échoue.
- `prefers-reduced-motion` : rends une frame statique et coupe la boucle.
- Un shader plein écran doit rester sous ~3 ms GPU ; mesure avec `renderer.info` et Spector.js.

## Exemple Three.js

```js
const material = new THREE.ShaderMaterial({
  uniforms: {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(w, h) },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uColorA: { value: new THREE.Color("#0b0c10") },
    uColorB: { value: new THREE.Color("#c2763a") },
    uColorC: { value: new THREE.Color("#f2e6d0") },
    uIntensity: { value: 1 },
  },
  vertexShader: document.querySelector("#vertex")!.textContent!,
  fragmentShader: document.querySelector("#flow")!.textContent!,
});
```
