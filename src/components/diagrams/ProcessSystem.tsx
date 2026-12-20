"use client";
import { useState } from "react";
import { processStages } from "@/content/core";
import { Plus } from "@/components/ui/icons";

/** Discover → Optimize as a closed engineering loop. The list is the
 *  accessible control; the SVG mirrors its state (aria-hidden). */
const LOOP = "M120 60H520A60 60 0 0 1 580 120V280A60 60 0 0 1 520 340H120A60 60 0 0 1 60 280V120A60 60 0 0 1 120 60Z";
const PERIM = 1497;
const NODES = [
  { x: 140, y: 60, at: 20, ly: -18 }, { x: 320, y: 60, at: 200, ly: -18 }, { x: 500, y: 60, at: 380, ly: -18 },
  { x: 500, y: 340, at: 768, ly: 30 }, { x: 320, y: 340, at: 948, ly: 30 }, { x: 140, y: 340, at: 1128, ly: 30 },
];

export function ProcessSystem() {
  const [active, setActive] = useState(0);
  const s = processStages[active];
  return (
    <div className="process">
      <div className="process__diagram frame" aria-hidden>
        <svg viewBox="0 0 640 400">
          <path d={LOOP} fill="none" stroke="rgba(168,181,194,0.22)" strokeWidth={1} />
          <path d={LOOP} fill="none" stroke="var(--arctic)" strokeWidth={1.5}
            strokeDasharray={`${NODES[active].at} ${PERIM}`} style={{ transition: "stroke-dasharray 900ms var(--ease-out)" }} />
          <path key={active} d={LOOP} fill="none" stroke="var(--arctic)" strokeWidth={1} className="flow-dash" opacity={0.5} />
          {/* centre readout */}
          <text x={320} y={178} textAnchor="middle" fill="var(--text-3)" style={{ font: "500 11px var(--font-mono)", letterSpacing: "0.14em" }}>STAGE {String(active + 1).padStart(2, "0")} / 06</text>
          <text x={320} y={226} textAnchor="middle" fill="var(--white)" style={{ font: "500 44px var(--font-sans)", letterSpacing: "-0.03em" }}>{s.name}</text>
          <line x1={250} y1={252} x2={390} y2={252} stroke="rgba(168,181,194,0.3)" />
          <text x={320} y={276} textAnchor="middle" fill="var(--text-2)" style={{ font: "400 12px var(--font-mono)", letterSpacing: "0.06em" }}>{s.key === "optimize" ? "FEEDS BACK INTO DISCOVER" : "→ " + processStages[active + 1].name.toUpperCase()}</text>
          {NODES.map((n, i) => (
            <g key={i} onClick={() => setActive(i)} style={{ cursor: "pointer" }}>
              <circle cx={n.x} cy={n.y} r={i === active ? 16 : 10} fill="var(--obsidian)" stroke={i <= active ? "var(--arctic)" : "rgba(168,181,194,0.45)"} className="node-ring" />
              <rect x={n.x - 4} y={n.y - 4} width={8} height={8} fill={i === active ? "var(--arctic)" : i < active ? "var(--titanium)" : "var(--steel)"} />
              <text x={n.x} y={n.y + n.ly} textAnchor="middle" fill={i === active ? "var(--white)" : "var(--text-3)"} style={{ font: "500 11px var(--font-mono)", letterSpacing: "0.12em" }}>
                {String(i + 1).padStart(2, "0")} {processStages[i].name.toUpperCase()}
              </text>
            </g>
          ))}
          <text x={32} y={392} fill="var(--text-3)" style={{ font: "400 10px var(--font-mono)", letterSpacing: "0.12em" }}>DORSYVEN ENGAGEMENT MODEL · CLOSED LOOP</text>
        </svg>
      </div>
      <ol className="process__steps">
        {processStages.map((st, i) => (
          <li key={st.key} className="process__step" data-active={i === active}>
            <button type="button" aria-expanded={i === active} aria-controls={`stage-${st.key}`} onClick={() => setActive(i)}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="name">{st.name}</span>
                <span className="small" style={{ display: "block", marginTop: 4 }}>{st.summary}</span>
              </span>
              <Plus style={{ transform: i === active ? "rotate(45deg)" : undefined, transition: "transform 300ms" }} />
            </button>
            <div className="detail" id={`stage-${st.key}`} aria-hidden={i !== active}>
              <div><p>{st.detail}</p><p>{st.output}</p></div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
