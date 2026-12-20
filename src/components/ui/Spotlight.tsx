"use client";
import { useEffect } from "react";

/**
 * Cursor-following light for cards marked `.spot`. One delegated pointermove listener
 * writes --mx / --my on the card under the pointer; the glow itself is CSS.
 * Mouse/pen only, and off under reduced motion.
 */
export function Spotlight() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, last: PointerEvent | null = null;
    const apply = () => {
      raf = 0;
      if (!last) return;
      const card = (last.target as Element | null)?.closest?.(".spot") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${last.clientX - r.left}px`);
      card.style.setProperty("--my", `${last.clientY - r.top}px`);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => { document.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
