import { ImageResponse } from "next/og";
import { layoutWord, MONOGRAM, WORDMARK_STROKE } from "@/lib/brand/glyphs";

export const alt = "Dorsyven Industries | Engineering human progress";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const { parts, width } = layoutWord();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0A0F1F", backgroundImage: "linear-gradient(rgba(168,181,194,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(168,181,194,0.06) 1px, transparent 1px)", backgroundSize: "64px 64px", color: "#F4F7FA" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <svg width="88" height="88" viewBox={MONOGRAM.viewBox}>
            <path d={MONOGRAM.spine} fill="#F4F7FA" /><path d={MONOGRAM.arc} fill="#F4F7FA" />
            <circle cx={MONOGRAM.axis.cx} cy={MONOGRAM.axis.cy} r={MONOGRAM.axis.r} fill="#5CB8FF" />
          </svg>
          <svg width={width * 2.2} height={48} viewBox={`-1 -1 ${width + 2} 22`}>
            <g fill="none" stroke="#F4F7FA" strokeWidth={WORDMARK_STROKE}>
              {parts.map((p, i) => <path key={i} transform={`translate(${p.x} 0)`} d={p.d} />)}
            </g>
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, letterSpacing: -3, lineHeight: 1.02, maxWidth: 900 }}>Engineering the next era of human progress.</div>
          <div style={{ fontSize: 26, color: "#A8B5C2" }}>Industrial robotics · Life sciences automation · Southern California</div>
        </div>
      </div>
    ),
    size,
  );
}
