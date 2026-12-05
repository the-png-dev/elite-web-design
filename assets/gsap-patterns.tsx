"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";

/* Tous les plugins sont gratuits (GSAP 3.13+). Enregistre une seule fois. */
gsap.registerPlugin(
  ScrollTrigger,
  SplitText,
  Flip,
  Draggable,
  InertiaPlugin,
  DrawSVGPlugin,
  useGSAP
);

/* ==========================================================================
   1. SPLIT HEADING — lignes masquées, re-split après chargement des fontes.
   ========================================================================== */

export function SplitHeading({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!ref.current) return;
        const split = SplitText.create(ref.current, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: 0.9,
              stagger: 0.06,
              ease: "expo.out",
            });
          },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <h2 ref={ref} className={className}>
      {children}
    </h2>
  );
}

/* ==========================================================================
   2. PINNED STORY — section épinglée + panneaux qui entrent au scroll.
   Desktop uniquement, reduced-motion rendu statique.
   ========================================================================== */

export function PinnedStory({
  panels,
}: {
  panels: { title: string; body: string }[];
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (!root.current) return;
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "+=180%",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
            },
          });
          tl.from(".story-panel", {
            xPercent: 100,
            opacity: 0,
            stagger: 0.15,
            ease: "none",
          });
          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        }
      );
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div ref={root} className="relative min-h-dvh overflow-hidden">
      <div className="flex h-dvh items-center gap-4 px-4">
        {panels.map((panel) => (
          <article
            key={panel.title}
            className="story-panel hairline-card w-[78vw] max-w-xl shrink-0 p-8"
          >
            <h3 className="text-h2 font-display text-ink-primary">{panel.title}</h3>
            <p className="mt-3 max-w-[46ch] text-sm text-ink-secondary">
              {panel.body}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   3. FLIP GRID — capture → changement de layout → Flip.from.
   ========================================================================== */

export function FlipGrid({ items }: { items: string[] }) {
  const [expanded, setExpanded] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const pending = useRef<ReturnType<typeof Flip.getState> | null>(null);

  const toggle = () => {
    if (!gridRef.current) return;
    pending.current = Flip.getState(gridRef.current.querySelectorAll(".flip-item"));
    setExpanded((value) => !value);
  };

  useLayoutEffect(() => {
    if (!pending.current) return;
    const tween = Flip.from(pending.current, {
      duration: 0.6,
      ease: "power3.inOut",
      absolute: true,
      stagger: 0.03,
    });
    pending.current = null;
    return () => {
      tween?.kill();
    };
  }, [expanded]);

  return (
    <div>
      <button
        type="button"
        onClick={toggle}
        className="mb-4 min-h-11 rounded-full border border-border-strong px-4 text-sm text-ink-primary"
      >
        {expanded ? "Vue compacte" : "Vue étendue"}
      </button>
      <div
        ref={gridRef}
        className={
          expanded
            ? "relative grid grid-cols-1 gap-4 md:grid-cols-2"
            : "relative grid grid-cols-2 gap-3 md:grid-cols-3"
        }
      >
        {items.map((item) => (
          <div
            key={item}
            className="flip-item hairline-card grid min-h-28 place-items-center p-4 text-sm text-ink-secondary"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   4. DRAGGABLE CARDS — drag + inertie, borné au conteneur.
   ========================================================================== */

export function DraggableCards({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const instances = Draggable.create(".drag-card", {
          type: "x,y",
          bounds: root.current ?? undefined,
          edgeResistance: 0.65,
          inertia: true,
        });
        return () => instances.forEach((instance) => instance.kill());
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      className="relative min-h-80 touch-none overflow-hidden rounded-outer border border-border-subtle bg-surface-2 p-4"
    >
      {children}
    </div>
  );
}

/* ==========================================================================
   5. SVG DRAW — tracé au scroll, sans pathLength manuel.
   ========================================================================== */

export function SvgDraw({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!ref.current) return;
        gsap.fromTo(
          ".draw-path",
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            duration: 1.6,
            ease: "power2.inOut",
            stagger: 0.12,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 75%",
              once: true,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <svg ref={ref} className={className}>
      {children}
    </svg>
  );
}
