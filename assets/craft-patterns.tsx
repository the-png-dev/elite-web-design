"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "motion/react";

/* ==========================================================================
   0. PROVIDER — à placer une seule fois à la racine de l'application.
   Sans lui, les animations Motion ignorent `prefers-reduced-motion`.
   ========================================================================== */

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/* ==========================================================================
   1. TACTILE BUTTON
   Physique spring réelle, reflet zénithal, type="button" par défaut.
   ========================================================================== */

interface TactileButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "ghost";
  children: React.ReactNode;
}

export function TactileButton({
  variant = "primary",
  className = "",
  children,
  type = "button",
  ...props
}: TactileButtonProps) {
  const base =
    "relative inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50 disabled:pointer-events-none";

  const styles =
    variant === "primary"
      ? "bg-ink-primary text-surface-0 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_4px_14px_rgba(0,0,0,0.22)] hover:opacity-90"
      : "bg-surface-1 text-ink-primary border border-border-subtle hover:border-border-strong hover:bg-surface-2 shadow-[inset_0_1px_0_0_var(--specular-top)]";

  return (
    <motion.button
      type={type}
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

/* ==========================================================================
   2. SPOTLIGHT SURFACE
   Halo thémé via --spotlight (blanc en dark, noir très faible en light).
   Zéro re-render React : variables CSS écrites directement dans le DOM.
   ========================================================================== */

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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), var(--spotlight), transparent 65%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/* ==========================================================================
   3. EDITORIAL REVEAL
   - `useReducedMotion` court-circuite l'animation même sans provider.
   - `data-reveal` rend le contenu visible si JS est coupé (CSS tokens).
   ========================================================================== */

export function EditorialReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div data-reveal className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      data-reveal
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ==========================================================================
   4. THEME — script anti-FOUC + toggle accessible.
   Placez <ThemeScript /> dans le <head>, avant tout CSS.
   ========================================================================== */

const THEME_SCRIPT = `(function(){try{var s=localStorage.getItem("theme");var d=s==="dark"||(!s&&window.matchMedia("(prefers-color-scheme: dark)").matches);var t=d?"dark":"light";document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />;
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* stockage indisponible : le thème reste valable pour la session */
    }
    setTheme(next);
  };

  const label =
    theme === "dark" ? "Passer en thème clair" : "Passer en thème sombre";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-pressed={theme === "dark"}
      className={`inline-flex size-11 items-center justify-center rounded-full border border-border-subtle bg-surface-1 text-ink-secondary transition-colors hover:border-border-strong hover:text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
    >
      {/* Lune : visible en clair */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-4 dark:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5Z" />
      </svg>
      {/* Soleil : visible en sombre */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="hidden size-4 dark:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
      </svg>
    </button>
  );
}

/* ==========================================================================
   5. KBD — raccourci clavier style touche physique.
   ========================================================================== */

export function Kbd({ children }: { children: React.ReactNode }) {
  return <kbd className="kbd-key">{children}</kbd>;
}

/* ==========================================================================
   6. FIELD — label, hint, erreur inline, ARIA corrects.
   ========================================================================== */

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

export function Field({
  label,
  hint,
  error,
  id,
  className = "",
  ...props
}: FieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={fieldId} className="text-sm font-medium text-ink-primary">
        {label}
      </label>
      {hint ? (
        <p id={hintId} className="text-xs text-ink-muted">
          {hint}
        </p>
      ) : null}
      <input
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`min-h-11 rounded-inner border bg-surface-1 px-3 py-2 text-sm text-ink-primary placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          error ? "border-danger" : "border-border-subtle"
        }`}
        {...props}
      />
      {error ? (
        <p id={errorId} role="alert" className="text-xs text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/* ==========================================================================
   7. EMPTY STATE — jamais « Aucune donnée » nu.
   ========================================================================== */

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-outer border border-dashed border-border-subtle px-6 py-12 text-center">
      {icon ? <div className="text-ink-muted">{icon}</div> : null}
      <p className="text-base font-medium text-ink-primary">{title}</p>
      <p className="max-w-[42ch] text-sm text-ink-secondary">{description}</p>
      {action}
    </div>
  );
}

/* ==========================================================================
   8. SKELETON — épouse la forme finale, pas une barre générique.
   ========================================================================== */

export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-inner bg-surface-2 ${className}`}
    />
  );
}
