"use client";
import { useState, type KeyboardEvent } from "react";

/** Approach illustration — NOT a software product. Six decision stages with
 *  forward flow and feedback edges; nodes are keyboard-operable buttons. */
const NODES = [
  { k: "data", name: "Operational data", x: 100, y: 200,
    in: "Volumes, cycle times, staffing, quality records, equipment logs.",
    ai: "Data tools can help clean, structure and summarize records that already exist.",
    human: "People confirm the data reflects how the process really runs." },
  { k: "opps", name: "Opportunity identification", x: 270, y: 110,
    in: "Process maps, bottleneck observations, task-level time studies.",
    ai: "Analysis can highlight repetitive, high-volume tasks and recurring delays.",
    human: "Operators and engineers judge which tasks are realistically automatable." },
  { k: "fin", name: "Financial evaluation", x: 450, y: 200,
    in: "Installed costs, realizable savings, recurring costs, utilization.",
    ai: "Models make assumptions explicit and test sensitivity quickly.",
    human: "Finance and operations validate every assumption." },
  { k: "src", name: "Technology sourcing", x: 630, y: 110,
    in: "Requirements brief, regional supplier landscape.",
    ai: "Search and comparison tools widen the set of providers considered.",
    human: "Qualification of suppliers relies on references and verified capability." },
  { k: "tech", name: "Technical review", x: 810, y: 200,
    in: "Proposals, layouts, interface and safety plans.",
    ai: "Structured comparison helps surface scope gaps between proposals.",
    human: "Qualified engineers assess feasibility, safety and integration risk." },
  { k: "plan", name: "Deployment planning", x: 980, y: 110,
    in: "Milestones, readiness, acceptance criteria.",
    ai: "Tracking tools keep decisions, issues and dependencies visible.",
    human: "Teams own change management, training and acceptance." },
];
const FEEDBACK = [[5, 0], [4, 2], [2, 1]];

export function IntelligenceNetwork() {
  const [a, setA] = useState(0);
  const n = NODES[a];
  const key = (e: KeyboardEvent, i: number) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setA(i); }
    if (e.key === "ArrowRight") { e.preventDefault(); setA((i + 1) % NODES.length); (e.currentTarget.parentElement?.children[(i + 1) % NODES.length] as SVGGElement)?.focus(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); const j = (i - 1 + NODES.length) % NODES.length; setA(j); (e.currentTarget.parentElement?.children[j] as SVGGElement)?.focus(); }
  };
  return (
    <div className="network frame">
      <div className="network__scroll" tabIndex={0} role="region" aria-label="Decision framework diagram (scrolls horizontally)">
      <svg viewBox="0 0 1080 320" role="group" aria-label="Decision framework: select a stage to see how data, AI and engineering judgment contribute">
        <defs>
          <pattern id="net-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="rgba(168,181,194,0.07)" /></pattern>
        </defs>
        <rect width={1080} height={320} fill="url(#net-grid)" />
        <g aria-hidden>
          {NODES.slice(0, -1).map((p, i) => (
            <line key={i} className="net-edge" data-active={i < a} x1={p.x} y1={p.y} x2={NODES[i + 1].x} y2={NODES[i + 1].y} />
          ))}
          {FEEDBACK.map(([f, t], i) => (
            <path key={`f${i}`} d={`M${NODES[f].x} ${NODES[f].y + 26} Q ${(NODES[f].x + NODES[t].x) / 2} ${290 - i * 18} ${NODES[t].x} ${NODES[t].y + 26}`}
              fill="none" stroke="rgba(102,208,196,0.35)" strokeDasharray="3 6" />
          ))}
          <text x={540} y={312} textAnchor="middle" fill="#8593a1" style={{ font: "400 10px var(--font-mono)", letterSpacing: "0.12em" }}>FEEDBACK: RESULTS REFINE EARLIER ASSUMPTIONS</text>
        </g>
        <g>
          {NODES.map((p, i) => (
            <g key={p.k} className="net-node" data-active={i === a} role="button" tabIndex={0} aria-pressed={i === a}
              onClick={() => setA(i)} onKeyDown={(e) => key(e, i)} transform={`translate(${p.x} ${p.y})`}>
              <rect className="net-node__box" x={-90} y={-24} width={180} height={48} />
              <rect x={-90} y={-24} width={4} height={48} fill={i <= a ? "var(--arctic)" : "var(--steel)"} />
              <text x={-76} y={-6} fill="#8593a1" style={{ font: "400 9px var(--font-mono)", letterSpacing: "0.12em" }}>{String(i + 1).padStart(2, "0")}</text>
              <text x={-76} y={11} fill="var(--white)" style={{ font: "500 12px var(--font-sans)" }}>{p.name}</text>
            </g>
          ))}
        </g>
      </svg>
      </div>
      <div className="network__legend" aria-live="polite">
        <div>
          <span className="mono">Stage {a + 1} of 6</span>
          <h3 className="h3 mt-3">{n.name}</h3>
          <p className="small mt-4"><span className="tag-illustrative">Illustrates our approach, not a software product</span></p>
        </div>
        <dl className="review" style={{ borderTop: 0 }}>
          <div><dt>Inputs</dt><dd>{n.in}</dd></div>
          <div><dt>Where data &amp; AI can help</dt><dd>{n.ai}</dd></div>
          <div><dt>Where human judgment is required</dt><dd>{n.human}</dd></div>
        </dl>
      </div>
    </div>
  );
}
