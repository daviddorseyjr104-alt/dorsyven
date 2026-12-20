import { layoutWord, MONOGRAM, WORDMARK_STROKE } from "@/lib/brand/glyphs";

export function Monogram({ className, title }: { className?: string; title?: string }) {
  return (
    <svg className={className ?? "monogram"} viewBox={MONOGRAM.viewBox} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path d={MONOGRAM.spine} fill="currentColor" />
      <path d={MONOGRAM.arc} fill="currentColor" />
      <circle cx={MONOGRAM.axis.cx} cy={MONOGRAM.axis.cy} r={MONOGRAM.axis.r} fill="var(--arctic)" />
    </svg>
  );
}

export function Wordmark({ className, title }: { className?: string; title?: string }) {
  const { parts, width } = layoutWord();
  return (
    <svg className={className ?? "wordmark"} viewBox={`-1 -1 ${width + 2} 22`} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <g fill="none" stroke="currentColor" strokeWidth={WORDMARK_STROKE} strokeLinejoin="miter">
        {parts.map((p, i) => (
          <path key={i} transform={`translate(${p.x.toFixed(2)} 0)`} d={p.d} />
        ))}
      </g>
    </svg>
  );
}
