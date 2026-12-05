# Animation 3D & Shaders

La 3D et les shaders sont des **médiums**, pas des décorations. Utilise-les quand la profondeur, la matière ou la lumière racontent quelque chose que le CSS ne peut pas raconter.

---

## 1. Quand utiliser la 3D / les shaders

**Oui** : produit physique, architecture, data spatiale, storytelling immersif, matière de marque, hero signature, visualisation scientifique.

**Non** : CRM comptable, formulaire de paiement, page de tarifs, blog, dashboard dense, site dont le LCP est déjà fragile.

**Règles** :

- Une seule scène 3D par page. Deux scènes = deux budgets GPU.
- La 3D ne doit jamais porter une information critique seule.
- Le contenu doit être lisible avant le chargement de la scène.
- Sur mobile, prévois une version dégradée ou statique.

---

## 2. Choisir la stack

| Stack | Quand | Coût |
|---|---|---|
| **CSS 3D** (`perspective`, `transform`) | Cartes, tilt, parallaxe légère | Quasi nul |
| **Three.js** vanilla | Contrôle total, scène simple, site non-React | ~150 Ko |
| **React Three Fiber** | React, composition déclarative, écosystème Drei | ~150 Ko + React |
| **Drei** | Helpers R3F (OrbitControls, Environment, Html, shaderMaterial) | + |
| **Babylon.js** | Jeu, physique, scène lourde, tooling | Plus lourd |
| **Raw WebGL** | Un shader plein écran, zéro librairie | Léger, mais bas niveau |
| **WebGPU** | Projet avancé, compute, rendu moderne | Support encore partiel |

Pour un shader plein écran, raw WebGL ou un `<canvas>` + `ShaderMaterial` suffit. N'installe pas Three + R3F pour un gradient animé.

---

## 3. React Three Fiber : squelette

```tsx
"use client";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Environment, Preload } from "@react-three/drei";

export function Scene() {
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 4], fov: 45 }}
      frameloop="demand"
    >
      <color attach="background" args={["#0b0c10"]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 3]} intensity={1.2} />
      <Suspense fallback={null}>
        <Model />
        <Environment preset="studio" />
        <Preload all />
      </Suspense>
    </Canvas>
  );
}
```

- `dpr={[1, 2]}` : jamais 3x/4x.
- `frameloop="demand"` si la scène est statique ou interactive ponctuelle ; `always` seulement pour une animation continue.
- `Suspense` obligatoire pour les assets.
- `PerformanceMonitor` de Drei pour baisser le DPR si le FPS chute.

---

## 4. Three.js vanilla : squelette

```js
import * as THREE from "three";

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(width, height);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
camera.position.set(0, 0, 4);

function resize() {
  const w = container.clientWidth;
  const h = container.clientHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
```

- `outputColorSpace` et `toneMapping` avant de charger les textures.
- `alpha: true` si le canvas doit se fondre dans le fond CSS.
- `renderer.setAnimationLoop()` gère le RAF et XR.
- Détruis géométries, matériaux, textures, renderer au démontage.

---

## 5. Pipeline assets 3D

| Étape | Outil | Règle |
|---|---|---|
| Modèle | Blender, Spline, client | GLB, pas FBX en prod |
| Compression géométrie | Draco ou Meshopt | Active selon le budget décodeur |
| Textures | KTX2 / Basis | Évite les PNG 4K |
| Matériaux | PBR standard | `MeshStandardMaterial` avant `Physical` |
| LOD | Three LOD / Drei | 3 niveaux max |
| Instancing | `InstancedMesh` | Milliers d'objets identiques |
| Optimisation | gltf-transform | `gltf-transform optimize` |

Budgets indicatifs :

- Desktop : < 1 M triangles, < 100 draw calls, textures < 2K.
- Mobile : < 300 k triangles, < 50 draw calls, textures < 1K.
- Une texture 4K = ~64 Mo en VRAM non compressée. Compresse.

---

## 6. Lumière & matériaux

- Une source principale, une secondaire, une ambiance. Pas 12 lumières.
- Ombres : `shadow.mapSize` 1024–2048, pas 4096 ; une seule lumière projette.
- `MeshStandardMaterial` par défaut ; `MeshPhysicalMaterial` seulement pour verre/transmission (coûteux).
- `transmission` + `roughness` + `thickness` : réserve aux héros, pas à 40 objets.
- Environnement : HDRI 1K–2K, `Environment` de Drei, `envMapIntensity` pour fondre.
- `toneMapping` cohérent avec la direction artistique (ACES pour le cinéma, Neutral pour le produit).

---

## 7. Shaders GLSL

### Structure
- **Vertex** : position, UV, normale, déplacement.
- **Fragment** : couleur, lumière, bruit, transparence.
- **Uniforms** : `uTime`, `uResolution`, `uMouse`, `uProgress`, couleurs.
- **Varyings** : données interpolées vertex → fragment.

### ShaderMaterial minimal
```js
const material = new THREE.ShaderMaterial({
  uniforms: {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(width, height) },
    uColorA: { value: new THREE.Color("#0b0c10") },
    uColorB: { value: new THREE.Color("#c2763a") },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    varying vec2 vUv;
    uniform float uTime;
    uniform vec3 uColorA;
    uniform vec3 uColorB;

    void main() {
      float wave = sin(vUv.x * 6.0 + uTime) * 0.5 + 0.5;
      vec3 color = mix(uColorA, uColorB, wave * vUv.y);
      gl_FragColor = vec4(color, 1.0);
    }
  `,
});
```

`assets/shaders/` contient des fragments prêts à adapter : `flow.frag`, `grain.frag`, `fresnel.frag`, `displacement.vert`, `noise.glsl`.

### Règles shader
- `precision highp float` en fragment.
- Normalise le temps (`uTime` en secondes) et les UV.
- Évite les branches dynamiques dans les boucles.
- Pas de `texture2D` dans une boucle sans raison.
- Compile les shaders au chargement, pas au premier scroll.
- Prévois un fallback si la compilation échoue.
- Un shader plein écran coûte ~1–3 ms GPU ; un postprocess en chaîne peut tripler.

---

## 8. Postprocessing

- `EffectComposer` + `RenderPass` + effets.
- Bloom, vignette, grain, chromatic aberration, SSAO : choisis **un ou deux**, pas cinq.
- `UnrealBloomPass` est coûteux : résolution réduite, seuil élevé.
- `SMAA`/`FXAA` selon le besoin ; `antialias: true` suffit souvent.
- Rends le composer à la résolution du canvas, pas 4K.
- Désactive le postprocess sur mobile si le FPS chute.

---

## 9. Au-delà de la scène de base

### GPU instancing / particules
Pour des milliers d'objets identiques, un seul draw call :

```js
const geometry = new THREE.IcosahedronGeometry(0.06, 0);
const material = new THREE.MeshBasicMaterial({ color: 0xd99a5a });
const mesh = new THREE.InstancedMesh(geometry, material, 2000);
const dummy = new THREE.Object3D();

for (let i = 0; i < 2000; i++) {
  dummy.position.set(
    (Math.random() - 0.5) * 6,
    (Math.random() - 0.5) * 4,
    (Math.random() - 0.5) * 6
  );
  dummy.updateMatrix();
  mesh.setMatrixAt(i, dummy.matrix);
}
mesh.instanceMatrix.needsUpdate = true;
```

Pour des particules, `Points` + `BufferGeometry` est souvent suffisant. Si tu veux des tailles/rotations par particule, passe par un shader `gl_PointSize` et des attributs custom. Budget : ~100 k points desktop, ~30 k mobile.

### Physique
- **3D** : Rapier (`@dimforge/rapier3d-compat`) ou cannon-es. Pas à chaque frame : pas fixe (60 Hz) découplé du rendu.
- **2D** : Matter.js pour une scène planaire, ou une simple simulation maison pour 20 objets.
- Synchronise les matrices d'instance une fois par frame, jamais le DOM.
- Les corps physiques ne sont pas accessibles : fournis une alternative clavier/texte pour les informations critiques.

### Animations GLTF / squelette / morph
```js
const gltf = await new GLTFLoader().loadAsync("/model.glb");
const mixer = new THREE.AnimationMixer(gltf.scene);
mixer.clipAction(gltf.animations[0]).play();
// dans la boucle : mixer.update(delta)
```
- `AnimationMixer` + `useAnimations` (Drei) pour les clips.
- Morph targets : coûteux en mémoire ; limite le nombre de cibles.
- Squelette : < 80 os pour du web temps réel, sinon LOD/statique.
- Compresse le GLB, retire les animations inutilisées, garde une seule scène.

### Textures vidéo
- `VideoTexture` + `<video muted playsinline>` ; pas de son autoplay.
- Un bouton pause, une poster image, `texture.dispose()` au démontage.
- Évite 4K ; 1080p suffit pour un plan large.
- Si la vidéo est décorative : `aria-hidden`, fallback image en reduced-motion.

### Raymarching / volumétrique
- Un fragment shader plein écran peut simuler du volume sans géométrie.
- Budget : 32–64 steps desktop, 16–32 mobile ; dithering pour masquer le bruit.
- Pas de shadow map, pas de transparence triée.
- Fallback statique si le GPU est faible.

### WebGPU
- `WebGPURenderer` (Three) ou raw WebGPU pour du compute.
- Support encore partiel : détecte `navigator.gpu`, garde un fallback WebGL.
- Excellent pour les particules massives et le postprocessing compute.
- Ne mise pas tout le site sur WebGPU en 2026 : WebGL reste le socle.

### Tests 3D
- Context loss (`WEBGL_lose_context`), mobile milieu de gamme, 30 fps minimum.
- Teste le scroll au-dessus/dessous de la scène, le passage en arrière-plan, le redimensionnement.
- Vérifie `renderer.info.render.calls/triangles` et la mémoire texture.
- Teste sans WebGL : le fallback doit rester beau et lisible.

---

## 10. Performance

- **Draw calls** : < 100 desktop, < 50 mobile.
- **Triangles** : < 1 M desktop, < 300 k mobile.
- **Textures** : compressées, puissance de 2, mipmaps.
- **DPR** : `Math.min(devicePixelRatio, 2)`.
- **Pause** : `IntersectionObserver` + `visibilitychange` ; `renderer.setAnimationLoop(null)` hors écran.
- **Lazy** : `dynamic import()` de la scène, fond CSS immédiat.
- **Compilation** : `renderer.compile(scene, camera)` avant le premier rendu.
- **Context loss** : écoute `webglcontextlost`, affiche un fallback, restaure si possible.
- **Mémoire** : `geometry.dispose()`, `material.dispose()`, `texture.dispose()`, `renderer.dispose()`.

```js
const io = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) renderer.setAnimationLoop(render);
  else renderer.setAnimationLoop(null);
});
io.observe(container);
```

---

## 11. Accessibilité & fallback

- `<canvas role="img" aria-label="…">` ou fallback DOM visible.
- Le contenu critique ne doit pas être uniquement dans la scène.
- Contrôles clavier pour une scène interactive (pas seulement OrbitControls souris).
- Bouton pause pour toute animation continue.
- `prefers-reduced-motion` : rends une frame statique, coupe la boucle.
- Détection WebGL : si absent, affiche le poster CSS/SVG.
- Ne charge pas 3 Mo de GLB pour un fallback qui ne s'affichera jamais sur mobile.

```tsx
const reduce = useReducedMotion();
if (reduce) return <StaticPoster />;
```

---

## 12. Debug & QA

- `renderer.info.render.calls`, `.triangles`, `.memory` dans la console.
- Spector.js pour inspecter les draw calls.
- Chrome Performance : GPU, frames, long tasks.
- Teste sur un vrai mobile milieu de gamme, pas seulement le simulateur.
- Teste le context loss (`WEBGL_lose_context`).
- Teste avec le JS coupé, le mouvement réduit, le son coupé.
- Vérifie que le LCP ne dépend pas de la scène.

---

## 13. Anti-patterns

- 3 scènes 3D sur une page.
- Un GLB de 8 Mo non compressé.
- 12 lumières et 4 ombres.
- `MeshPhysicalMaterial` sur 50 objets.
- Un shader qui tourne hors écran.
- Un canvas sans `aria-label` ni fallback.
- Un `OrbitControls` qui capture le scroll de la page.
- Un postprocess bloom sur toute la page.
- Une scène qui bloque le premier rendu.
- Un `devicePixelRatio` à 3 sur iPhone.
