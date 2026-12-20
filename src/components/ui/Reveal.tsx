"use client";
import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from "react";

/**
 * Adds data-in="true" when the element enters the viewport. CSS performs the
 * motion (see .reveal / .reveal-line / .draw). Content is never hidden without
 * JS or with reduced motion.
 */
export function Reveal({ as: Tag = "div", children, className = "reveal", delay = 0, style, ...rest }: {
  as?: ElementType; children: ReactNode; className?: string; delay?: number; style?: CSSProperties; [k: string]: unknown;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { el.dataset.in = "true"; return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { el.dataset.in = "true"; io.disconnect(); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={className} style={{ ...style, ["--delay" as string]: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

/** Line-by-line headline reveal. Each line is masked and slides up. */
export function RevealLines({ as: Tag = "h2", lines, className = "", id }: { as?: ElementType; lines: ReactNode[]; className?: string; id?: string }) {
  return (
    <Reveal as={Tag} className={className} id={id}>
      {lines.map((l, i) => (
        <span key={i} className="reveal-line">
          <span style={{ ["--delay" as string]: `${i * 90}ms` }}>{l}</span>
        </span>
      ))}
    </Reveal>
  );
}
