"use client";
import { useEffect, useRef } from "react";

/**
 * A statement whose words light up one by one as it scrolls through the viewport.
 * One passive scroll listener writes a single --p (0–1) custom property; each word's
 * opacity is pure CSS math on its own --i, so there is no per-word JavaScript.
 * The full text is always in the DOM and readable; under reduced motion it is fully lit.
 * Dim words still meet 3:1 (large-text) contrast, so nothing is ever unreadable.
 */
/** `accent`: words that light up in the brand accent; `colors`: word → colour role (violet | teal | blue). */
export function ScrollWords({ text, accent = [], colors = {}, className = "", as: Tag = "p", id }: { text: string; accent?: string[]; colors?: Record<string, "violet" | "teal" | "blue">; className?: string; as?: "p" | "h2"; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.style.setProperty("--p", "1"); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts lighting when the block's top reaches 85% of the viewport, done when its bottom passes 45%.
      const start = vh * 0.85, end = vh * 0.45;
      const p = (start - r.top) / (start - end + r.height);
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, p))));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const clean = (w: string) => w.replace(/[^\p{L}\p{N}-]/gu, "").toLowerCase();
  const accents = new Set(accent.map((a) => a.toLowerCase()));

  return (
    <Tag ref={ref as never} id={id} className={`scroll-words ${className}`.trim()} style={{ ["--n" as string]: words.length }}>
      {words.map((w, i) => (
        <span key={i} className={colors[clean(w)] ? `sw sw--${colors[clean(w)]}` : accents.has(clean(w)) ? "sw sw--accent" : "sw"} style={{ ["--i" as string]: i }}>{w}{i < words.length - 1 ? " " : ""}</span>
      ))}
    </Tag>
  );
}
