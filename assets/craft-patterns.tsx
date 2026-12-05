"use client";

import React, { useRef } from "react";
import { motion, type HTMLMotionProps } from "motion/react";

/**
 * 1. TACTILE BUTTON
 * Physique spring réelle + reflet zénithal + alignement optique.
 */
interface TactileButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "ghost";
  children: React.ReactNode;
}

export function TactileButton({
  variant = "primary",
  className = "",
  children,
  ...props
}: TactileButtonProps) {
  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50 disabled:pointer-events-none";

  const styles =
    variant === "primary"
      ? "bg-ink-primary text-surface-0 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4),0_4px_14px_rgba(0,0,0,0.25)] hover:opacity-92"
      : "bg-surface-1 text-ink-primary border border-border-subtle hover:border-border-strong hover:bg-surface-2 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]";

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97, y: 0 }}
      transition={{ type: "spring", stiffness: 500, damping: 30, mass: 0.8 }}
      className={`${base} ${styles} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

/**
 * 2. SPOTLIGHT SURFACE (Zero React Re-render)
 * Utilise des variables CSS mises à jour directement dans le DOM pour 120fps constants.
 */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`group relative overflow-hidden hairline-card p-6 ${className}`}
    >
      {/* Halo subtil au survol */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), oklch(1 0 0 / 0.06), transparent 65%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * 3. EDITORIAL REVEAL
 * Révélation typographique nette avec courbe Expo Out.
 */
export function EditorialReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1], // Expo Out
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
