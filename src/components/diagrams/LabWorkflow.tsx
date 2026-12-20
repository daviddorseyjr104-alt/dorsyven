/** Laboratory workflow — generic stages with the decisions automation affects.
 *  Server-rendered SVG + an equivalent ordered list for assistive tech. */
const STAGES = [
  { k: "Sample intake", d: "Accessioning, labeling, tracking" },
  { k: "Preparation", d: "Extraction, purification, normalization" },
  { k: "Liquid handling", d: "Transfers, dilutions, plate setup" },
  { k: "Incubation", d: "Controlled time and environment" },
  { k: "Measurement", d: "Readers, imagers, analyzers" },
  { k: "Data", d: "Capture, QC, LIMS / ELN" },
];

export function LabWorkflow() {
  const w = 1080, step = w / STAGES.length;
  return (
    <figure className="frame panel" style={{ margin: 0, padding: "var(--space-5)" }}>
      <div className="network__scroll" tabIndex={0} role="region" aria-label="Laboratory workflow diagram (scrolls horizontally)">
        <svg viewBox={`0 0 ${w} 260`} aria-hidden style={{ minWidth: 820, width: "100%", height: "auto" }}>
          <line x1={step / 2} y1={120} x2={w - step / 2} y2={120} stroke="rgba(168,181,194,0.3)" />
          <line x1={step / 2} y1={120} x2={w - step / 2} y2={120} stroke="var(--sci)" strokeDasharray="2 8" className="flow-dash" />
          {STAGES.map((s, i) => {
            const x = step / 2 + i * step;
            const auto = i >= 1 && i <= 4;
            return (
              <g key={s.k}>
                <rect x={x - 62} y={84} width={124} height={72} fill="#111833" stroke={auto ? "var(--sci)" : "rgba(168,181,194,0.4)"} />
                <text x={x} y={112} textAnchor="middle" fill="#8593a1" style={{ font: "400 10px var(--font-mono)", letterSpacing: "0.12em" }}>{String(i + 1).padStart(2, "0")}</text>
                <text x={x} y={136} textAnchor="middle" fill="var(--white)" style={{ font: "500 14px var(--font-sans)" }}>{s.k}</text>
                <text x={x} y={186} textAnchor="middle" fill="#a8b5c2" style={{ font: "400 11px var(--font-sans)" }}>{s.d.split(", ")[0]}</text>
                <text x={x} y={202} textAnchor="middle" fill="#a8b5c2" style={{ font: "400 11px var(--font-sans)" }}>{s.d.split(", ").slice(1).join(", ")}</text>
                {auto && <text x={x} y={66} textAnchor="middle" fill="var(--sci)" style={{ font: "400 10px var(--font-mono)", letterSpacing: "0.12em" }}>AUTOMATABLE</text>}
              </g>
            );
          })}
          <text x={10} y={250} fill="#8593a1" style={{ font: "400 10px var(--font-mono)", letterSpacing: "0.12em" }}>GENERIC WORKFLOW · ACTUAL STEPS DEPEND ON THE ASSAY AND THE LABORATORY</text>
        </svg>
      </div>
      <figcaption className="visually-hidden">
        Generic laboratory workflow: {STAGES.map((s) => `${s.k} (${s.d})`).join(", then ")}. Preparation, liquid handling, incubation and measurement are commonly automated.
      </figcaption>
    </figure>
  );
}
