# Elite Web Design

An agent skill that turns web generation into the work of a **Principal Design Engineer & Creative Director**. The goal: interfaces that look custom-built by an elite studio, not generated at scale.

> The skill instructions are written in French. This file is an English overview. Contributions translating the references are welcome.

## What it enforces

- **Zero tolerance for AI slop**: no neon purple/cyan gradients on pure black, no `Inter` for display type, no three identical cards under a centered hero, no fake marketing copy, no decorative emojis in product UI.
- **Calibrated workflow**: S/M/L scope, existing-codebase audit, art direction, tokens, structure, craft, quality gate.
- **Constrained system**: 2–3 typefaces, WCAG AA-calibrated OKLCH dual-theme palette, one signature interaction.
- **Animation specialization**: motion direction and choreography, 2D (CSS/WAAPI, scroll, text, SVG, Canvas, GSAP/Lenis, transitions), 3D (Three/R3F), GLSL shaders, postprocessing, GPU budgets.
- **Official GSAP integration**: the 8 GreenSock skills (core, timeline, ScrollTrigger, plugins, utils, React, performance, frameworks) vendored under MIT, plus React patterns and a full demo.
- **Verifiable craft**: exact concentric radii, Expo/Quint Out curves, `min-h-dvh`, `tabular-nums`, zero CLS, all states.
- **Tooling**: contrast check, Playwright + axe-core audit, reduced motion, focus, themes, 375/768/1440, canvas/3D, motion budget.

## Structure

```
SKILL.md                      # Rules, workflow, index (French)
references/                   # 15 focused reference files + gsap/ (8 vendored GSAP docs)
assets/design-tokens.css      # Tailwind v4 tokens, AA, light + dark
assets/craft-patterns.tsx     # React UI reference components
assets/animation-patterns.tsx # Magnetic, tilt, parallax, shader canvas
assets/gsap-patterns.tsx      # SplitText, pin, Flip, drag, DrawSVG
assets/shaders/               # GLSL: flow, grain, fresnel, displacement
examples/landing.html         # Complete editorial landing
examples/app-shell.html       # Complete dashboard + Cmd+K
examples/motion-lab.html      # 2D/3D/shaders motion lab
examples/three-scene.html     # Three.js scene: shader, particles, bloom, pause
examples/gsap-lab.html        # GSAP: SplitText, pin, Flip, drag, SVG
scripts/audit-ui.mjs          # Playwright + axe audit
scripts/check-contrast.mjs    # WCAG AA token check
scripts/validate-skill.mjs    # Frontmatter, files, links
```

## Install

### ZCode
```bash
git clone https://github.com/the-png-dev/elite-web-design.git ~/.zcode/skills/elite-web-design
```

### Claude Code
```bash
git clone https://github.com/the-png-dev/elite-web-design.git ~/.claude/skills/elite-web-design
```

### Shared agents setup
```bash
git clone https://github.com/the-png-dev/elite-web-design.git ~/.agents/skills/elite-web-design
```

### Cursor
Cursor has no native skills folder. Use `SKILL.md` as a project rule (`.cursor/rules/elite-web-design.mdc`) or paste its content into the repo instructions.

## Animation

The skill covers motion as an art-direction layer:

- `references/animation-direction.md` — one hero moment, 2–3 secondary, motion budget, sound, accessibility.
- `references/animation-2d.md` — CSS/WAAPI, scroll-driven, kinetic type, SVG, Canvas 2D, GSAP + Lenis, View Transitions, cursor/magnetic, marquee, Lottie/Rive.
- `references/animation-3d-shaders.md` — Three.js, React Three Fiber, GLSL, postprocessing, GLB/DRACO/KTX2 pipeline, GPU budgets, context loss.
- `assets/animation-patterns.tsx` — `Magnetic`, `TiltCard`, `Parallax`, `Marquee`, `ShaderCanvas`.
- `assets/shaders/` — `flow.frag`, `grain.frag`, `fresnel.*`, `displacement.vert`, `noise.glsl`.
- `examples/motion-lab.html` — full-screen shader, Canvas 2D, CSS 3D, scrollytelling, SVG, pause, reduced motion.

Non-negotiables: no scroll hijacking, one 3D scene per page, reduced motion renders final states, canvas has `aria-label` + fallback, no critical information only in a canvas.

## Validate

```bash
npm install
npm run check          # contrast + skill structure
node scripts/audit-ui.mjs http://localhost:3000 /tmp/ui-audit --routes=/,/pricing --themes=light,dark
```

## Golden paths

Open `examples/landing.html`, `examples/app-shell.html`, `examples/motion-lab.html`, `examples/three-scene.html`, and `examples/gsap-lab.html` directly in a browser. No build step (Three.js and GSAP load from CDNs).

## License

MIT — see [LICENSE](LICENSE).

## Attributions

- `references/gsap/` is vendored from **[greensock/gsap-skills](https://github.com/greensock/gsap-skills)**, MIT © 2026 GreenSock. Full license: [`references/gsap/LICENSE`](references/gsap/LICENSE).
- GSAP is a trademark of GreenSock / Webflow. This skill is not affiliated with GreenSock.
- The demos load libraries from CDNs; bundle them in production.
