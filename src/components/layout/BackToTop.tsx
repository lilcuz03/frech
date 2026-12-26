"use client";

import { ArrowUp } from "lucide-react";

/**
 * Own rAF scroll instead of scrollTo({ behavior: "smooth" }): your global CSS
 * forces `scroll-behavior: auto !important` for Lenis, which would turn the
 * native smooth scroll into an instant jump.
 */
function scrollToTop() {
  const start = window.scrollY;
  if (start <= 0) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, 0);
    return;
  }

  const duration = Math.min(1400, 500 + start * 0.12);
  const t0 = performance.now();

  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / duration);
    const eased = 1 - Math.pow(1 - p, 4); // ease-out quart
    window.scrollTo(0, start * (1 - eased));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="footer-tag group ml-auto"
    >
      Back to top
      <ArrowUp
        size={14}
        aria-hidden
        className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5"
      />
    </button>
  );
}
