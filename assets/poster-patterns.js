/**
 * Poster patterns — vanilla ES modules, zéro dépendance.
 * Complète `assets/poster-tokens.css` et `references/animation-2d.md`.
 *
 * Règles : reduced-motion rend l'état final, tactile = tap (pas hover-only),
 * le visuel est aria-hidden et la donnée réelle vit dans un <dl> ou un sr-only.
 */

const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarsePointer = () => matchMedia("(pointer: coarse)").matches;

/**
 * Entrée d'un tableau à palettes : chaque tuile [data-flap-tile] se retourne
 * avec un stagger. En reduced-motion, l'état final est appliqué directement.
 *
 * @param {HTMLElement | null} root
 * @param {{ duration?: number, stagger?: number }} [options]
 * @returns {() => void} cleanup
 */
export function initBoard(root, { duration = 520, stagger = 32 } = {}) {
  if (!root) return () => {};
  const tiles = [...root.querySelectorAll("[data-flap-tile]")];
  if (!tiles.length) return () => {};

  const finish = () => root.classList.add("is-pret");
  if (reduceMotion() || typeof root.animate !== "function") {
    finish();
    return () => {};
  }

  const animations = tiles.map((tile, index) =>
    tile.animate(
      [
        { transform: "rotateX(-92deg)", opacity: 0.2 },
        { transform: "rotateX(0deg)", opacity: 1 },
      ],
      {
        duration,
        delay: index * stagger,
        easing: "cubic-bezier(.3,.2,.3,1)",
        fill: "backwards",
      }
    )
  );

  Promise.allSettled(animations.map((animation) => animation.finished)).then(finish);

  return () => {
    for (const animation of animations) animation.cancel();
    finish();
  };
}

/**
 * Pile de cartes : distribution à l'entrée + sélection au tap.
 * Les cartes doivent être des <button> (ou des éléments focusables) avec
 * [data-card], dans un conteneur [data-pile].
 *
 * @param {HTMLElement | null} root
 * @param {{ threshold?: number }} [options]
 * @returns {() => void} cleanup
 */
export function initCardPile(root, { threshold = 0.45 } = {}) {
  if (!root) return () => {};
  const cards = [...root.querySelectorAll("[data-card]")];
  if (!cards.length) return () => {};

  const rotations = [-5, 3, -2, 4];
  const animations = [];
  const controller = new AbortController();
  const { signal } = controller;

  const bindSelection = () => {
    root.addEventListener(
      "click",
      (event) => {
        const card = event.target.closest("[data-card]");
        if (!card || !root.contains(card)) return;
        const already = card.classList.contains("is-choisie");
        for (const other of cards) other.classList.remove("is-choisie");
        card.classList.toggle("is-choisie", !already);
      },
      { signal }
    );
  };

  const reveal = () => {
    cards.forEach((card, index) => {
      const rotation = rotations[index % rotations.length];
      const animation = card.animate(
        [
          { opacity: 0, transform: `translateY(-120%) rotate(${rotation - 3}deg)` },
          {
            opacity: 1,
            transform: `translateY(3%) rotate(${rotation}deg)`,
            offset: 0.72,
          },
          { opacity: 1, transform: `translateY(0) rotate(${rotation}deg)` },
        ],
        {
          duration: 820,
          delay: index * 70,
          easing: "cubic-bezier(.2,.9,.3,1.25)",
          fill: "backwards",
        }
      );
      animations.push(animation);
      animation.finished.then(
        () => card.classList.add("is-pose"),
        () => card.classList.add("is-pose")
      );
    });
  };

  bindSelection();

  if (reduceMotion() || !("IntersectionObserver" in window)) {
    cards.forEach((card) => card.classList.add("is-pose"));
    return () => controller.abort();
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      reveal();
    },
    { threshold }
  );
  observer.observe(root);

  return () => {
    observer.disconnect();
    controller.abort();
    for (const animation of animations) animation.cancel();
    cards.forEach((card) => card.classList.add("is-pose"));
  };
}

/**
 * Compte à rebours accessible : le HTML rend les valeurs initiales, le script
 * les met à jour chaque seconde. Les unités sont [data-unit="j|h|min|s"].
 * La date cible peut être passée en argument ou portée par `data-target`.
 *
 * @param {HTMLElement | null} root
 * @param {string} [targetDate] ISO 8601 (fallback : root.dataset.target)
 * @returns {() => void} cleanup
 */
export function initCountdown(root, targetDate = root?.dataset?.target) {
  if (!root) return () => {};
  const end = new Date(targetDate).getTime();
  if (!Number.isFinite(end)) return () => {};

  const units = new Map(
    [...root.querySelectorAll("[data-unit]")].map((el) => [el.dataset.unit, el])
  );
  if (!units.size) return () => {};

  let timer = 0;
  const pad = (value) => String(value).padStart(2, "0");

  const tick = () => {
    const remaining = Math.max(0, end - Date.now());
    const seconds = Math.floor(remaining / 1000);
    const values = {
      j: Math.floor(seconds / 86400),
      h: Math.floor((seconds % 86400) / 3600),
      min: Math.floor((seconds % 3600) / 60),
      s: seconds % 60,
    };
    for (const [unit, el] of units) el.textContent = pad(values[unit] ?? 0);
    if (remaining === 0) {
      root.classList.add("is-fini");
      clearInterval(timer);
    }
  };

  tick();
  timer = setInterval(tick, 1000);
  return () => clearInterval(timer);
}

/**
 * Indique si l'utilisateur préfère un pointeur grossier (tap).
 * Utile pour choisir une interaction sans dupliquer la media query.
 */
export const isCoarsePointer = coarsePointer;
