"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative layers behind the footer content:
 *  - a faint blueprint grid
 *  - a soft gold glow that eases after the cursor (desktop / hover devices only)
 * The glow position is written straight to CSS variables, so the pointer
 * never triggers a React re-render.
 */
export default function FooterBackdrop() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const footer = glow?.closest("footer");
    if (!glow || !footer) return;

    const canHover = window.matchMedia("(hover: hover)").matches;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!canHover || reduce) return;

    let raf = 0;
    let active = false;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;

    const render = () => {
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      glow.style.setProperty("--mx", `${x}px`);
      glow.style.setProperty("--my", `${y}px`);

      const settled =
        Math.abs(targetX - x) < 0.5 && Math.abs(targetY - y) < 0.5;
      raf = settled ? 0 : requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      const rect = footer.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;

      if (!active) {
        active = true;
        x = targetX;
        y = targetY;
        glow.style.opacity = "1";
      }
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onLeave = () => {
      active = false;
      glow.style.opacity = "0";
    };

    footer.addEventListener("pointermove", onMove);
    footer.addEventListener("pointerleave", onLeave);
    return () => {
      footer.removeEventListener("pointermove", onMove);
      footer.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className="footer-backdrop"
      aria-hidden
    >
      <div className="footer-grid" />
      <div
        ref={glowRef}
        className="footer-glow"
      />
    </div>
  );
}
