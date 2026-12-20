"use client";
import { useId, useMemo, useState } from "react";
import { computeRoi, ROI_EXAMPLE, ROI_YEARS, type RoiInputs } from "@/lib/roi";

const POS = "#4aa3e3", NEG = "#d66f4c"; // validated pair on #0a0f1f (dataviz validator, re-run after the palette change)
const usd = (n: number) => (n < 0 ? "−" : "") + "$" + Math.abs(Math.round(n)).toLocaleString("en-US");
const usdShort = (n: number) => { const a = Math.abs(n); const s = a >= 1e6 ? `${(a / 1e6).toFixed(1)}M` : a >= 1e3 ? `${Math.round(a / 1e3)}k` : `${Math.round(a)}`; return (n < 0 ? "−$" : "$") + s; };

const FIELDS: { k: keyof RoiInputs; label: string; hint: string }[] = [
  { k: "installedCost", label: "Installed automation cost", hint: "Equipment, tooling, safeguarding, integration, facility work and training." },
  { k: "laborSavings", label: "Annual realizable labor savings", hint: "Only costs that genuinely stop, or hiring that is avoided." },
  { k: "contribution", label: "Additional annual contribution profit", hint: "Margin on extra output you can sell. Exclude labor already counted above." },
  { k: "maintenance", label: "Annual maintenance costs", hint: "Service contracts, spare parts, wear items." },
  { k: "operating", label: "Annual operating expenses", hint: "Energy, consumables, software, support time." },
];

export function RoiCalculator() {
  const [raw, setRaw] = useState<Record<keyof RoiInputs, string>>(() =>
    Object.fromEntries(Object.entries(ROI_EXAMPLE).map(([k, v]) => [k, String(v)])) as Record<keyof RoiInputs, string>);
  const uid = useId();
  const inputs: RoiInputs = useMemo(() => Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, v.trim() === "" ? Number.NaN : Number(v.replace(/[,$\s]/g, ""))])) as RoiInputs, [raw]);
  const r = computeRoi(inputs);
  const hasErr = Object.keys(r.errors).length > 0;
  const set = (k: keyof RoiInputs) => (e: React.ChangeEvent<HTMLInputElement>) => setRaw((s) => ({ ...s, [k]: e.target.value }));
  const [hover, setHover] = useState<number | null>(null);

  // ---- chart geometry
  const W = 640, H = 280, padL = 64, padR = 16, padT = 24, padB = 36;
  const vals = r.cumulative;
  const max = Math.max(0, ...vals), min = Math.min(0, ...vals);
  const span = max - min || 1;
  const y = (v: number) => padT + ((max - v) / span) * (H - padT - padB);
  const bw = (W - padL - padR) / (ROI_YEARS + 1);
  const ticks = niceTicks(min, max);

  return (
    <div className="roi" id="roi-calculator">
      <form className="roi__inputs" onSubmit={(e) => e.preventDefault()} aria-describedby={`${uid}-disc`} noValidate>
        <p className="mono">Inputs · example values, replace with your own</p>
        {FIELDS.map((f) => (
          <div className="field" key={f.k}>
            <label htmlFor={`${uid}-${f.k}`}>{f.label}</label>
            <div className="money-input">
              <input id={`${uid}-${f.k}`} className="input" inputMode="decimal" autoComplete="off" value={raw[f.k]} onChange={set(f.k)}
                aria-invalid={!!r.errors[f.k]} aria-describedby={`${uid}-${f.k}-hint${r.errors[f.k] ? ` ${uid}-${f.k}-err` : ""}`} />
            </div>
            <span className="hint" id={`${uid}-${f.k}-hint`}>{f.hint}</span>
            {r.errors[f.k] && <span className="error" id={`${uid}-${f.k}-err`}>{r.errors[f.k]}</span>}
          </div>
        ))}
        <div className="field">
          <label htmlFor={`${uid}-util`}>Estimated utilization</label>
          <div className="range-row">
            <input type="range" min={0} max={100} step={1} value={Number.isFinite(inputs.utilization) ? inputs.utilization : 0} onChange={set("utilization")} aria-label="Estimated utilization slider" aria-valuetext={`${raw.utilization}%`} />
            <input id={`${uid}-util`} className="input" inputMode="numeric" value={raw.utilization} onChange={set("utilization")} aria-invalid={!!r.errors.utilization} aria-describedby={`${uid}-util-hint`} />
          </div>
          <span className="hint" id={`${uid}-util-hint`}>Share of planned operation actually achieved (percent). Applied once to the combined benefit.</span>
          {r.errors.utilization && <span className="error">{r.errors.utilization}</span>}
        </div>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => setRaw(Object.fromEntries(Object.entries(ROI_EXAMPLE).map(([k, v]) => [k, String(v)])) as Record<keyof RoiInputs, string>)}>Reset to example</button>
      </form>

      <div className="roi__out">
        <div className="roi__kpis" aria-live="polite">
          <div className="kpi"><span className="mono">Annual net benefit</span><output data-neg={r.annualNet < 0}>{hasErr ? "n/a" : usd(r.annualNet)}</output></div>
          <div className="kpi"><span className="mono">Simple payback</span><output>{hasErr ? "n/a" : r.paybackYears === null ? "Not reached" : `${r.paybackYears.toFixed(1)} yrs`}</output></div>
          <div className="kpi"><span className="mono">Annual simple ROI</span><output data-neg={(r.annualRoi ?? 0) < 0}>{hasErr || r.annualRoi === null ? "n/a" : `${(r.annualRoi * 100).toFixed(1)}%`}</output></div>
          <div className="kpi"><span className="mono">5 year cumulative net</span><output data-neg={r.fiveYearNet < 0}>{hasErr ? "n/a" : usd(r.fiveYearNet)}</output></div>
        </div>

        <div className="roi__chart">
          <p className="mono" id={`${uid}-chart-title`}>Cumulative net position at the end of each year (Y0 = installed cost)</p>
          {hasErr ? <p className="small mt-4">Correct the highlighted inputs to see the chart.</p> : (
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${uid}-chart-title`} aria-describedby={`${uid}-table`} onPointerLeave={() => setHover(null)}>
              {ticks.map((t) => (
                <g key={t}>
                  <line x1={padL} x2={W - padR} y1={y(t)} y2={y(t)} stroke="rgba(168,181,194,0.12)" />
                  <text x={padL - 8} y={y(t) + 4} textAnchor="end" fill="#95a2bf" style={{ font: "400 11px var(--font-mono)" }}>{usdShort(t)}</text>
                </g>
              ))}
              <line x1={padL} x2={W - padR} y1={y(0)} y2={y(0)} stroke="#a8b5c2" strokeWidth={1} />
              {vals.map((v, i) => {
                const x = padL + i * bw + 6, w = bw - 12; // 12px gap between bars
                const top = Math.min(y(v), y(0)), h = Math.max(1, Math.abs(y(v) - y(0)));
                const neg = v < 0;
                const r4 = Math.min(4, h / 2, w / 2);
                // 4px rounded data-end, square at the baseline
                const d = neg
                  ? `M${x} ${top}H${x + w}V${top + h - r4}Q${x + w} ${top + h} ${x + w - r4} ${top + h}H${x + r4}Q${x} ${top + h} ${x} ${top + h - r4}Z`
                  : `M${x} ${top + h}V${top + r4}Q${x} ${top} ${x + r4} ${top}H${x + w - r4}Q${x + w} ${top} ${x + w} ${top + r4}V${top + h}Z`;
                return (
                  <g key={i} onPointerEnter={() => setHover(i)}>
                    <rect x={padL + i * bw} y={padT} width={bw} height={H - padT - padB} fill="transparent" />
                    <path d={d} fill={neg ? NEG : POS} opacity={hover === null || hover === i ? 1 : 0.45} />
                    <text x={x + w / 2} y={H - padB + 18} textAnchor="middle" fill="#a8b5c2" style={{ font: "400 11px var(--font-mono)" }}>{`Y${i}`}</text>
                  </g>
                );
              })}
              {r.paybackYears !== null && r.paybackYears <= ROI_YEARS && (() => {
                const px = padL + r.paybackYears * bw + bw / 2;
                return (
                  <g aria-hidden>
                    <line x1={px} x2={px} y1={padT - 8} y2={H - padB} stroke="#f4f7fa" strokeDasharray="3 4" opacity={0.6} />
                    <text x={px + 6} y={padT - 2} fill="#f4f7fa" style={{ font: "500 11px var(--font-mono)" }}>{`BREAK EVEN ≈ ${r.paybackYears.toFixed(1)} YRS`}</text>
                  </g>
                );
              })()}
              {hover !== null && (() => {
                const v = vals[hover]; const bx = padL + hover * bw + bw / 2; const tx = Math.min(Math.max(bx - 80, padL), W - padR - 160);
                const ty = Math.max(padT, Math.min(y(v), y(0)) - 52);
                return (
                  <g pointerEvents="none">
                    <rect x={tx} y={ty} width={160} height={42} fill="#111833" stroke="rgba(168,181,194,0.35)" />
                    <text x={tx + 10} y={ty + 17} fill="#a8b5c2" style={{ font: "400 10px var(--font-mono)", letterSpacing: "0.1em" }}>{`END OF YEAR ${hover}`}</text>
                    <text x={tx + 10} y={ty + 34} fill="#f4f7fa" style={{ font: "500 13px var(--font-sans)" }}>{`${usd(v)} ${v < 0 ? "(below)" : "(above)"}`}</text>
                  </g>
                );
              })()}
            </svg>
          )}
          <div className="small mt-4" style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <span><i style={{ display: "inline-block", width: 10, height: 10, background: POS, marginRight: 8 }} />Above break even</span>
            <span><i style={{ display: "inline-block", width: 10, height: 10, background: NEG, marginRight: 8 }} />Below break even</span>
          </div>
        </div>

        <details>
          <summary>View as table</summary>
          <table className="prose mt-4" id={`${uid}-table`} style={{ maxWidth: "none" }}>
            <thead><tr><th scope="col">Year</th><th scope="col">Cumulative net position</th></tr></thead>
            <tbody>{vals.map((v, i) => <tr key={i}><td>{i}</td><td>{hasErr ? "n/a" : usd(v)}</td></tr>)}</tbody>
          </table>
        </details>
        <details>
          <summary>Formulas and assumptions</summary>
          <div className="prose small">
            <ul>
              <li><strong>Annual net benefit</strong> = utilization × (labor savings + additional contribution) − maintenance − operating expenses.</li>
              <li><strong>Simple payback</strong> = installed cost ÷ annual net benefit (shown only when the net benefit is positive).</li>
              <li><strong>Annual simple ROI</strong> = annual net benefit ÷ installed cost.</li>
              <li><strong>Five year cumulative net benefit</strong> = 5 × annual net benefit − installed cost.</li>
              <li><strong>No double counting:</strong> labor savings and additional contribution must describe different dollars. If extra output is produced by hours already counted as saved, count it once.</li>
              <li><strong>Not modelled:</strong> time value of money, taxes, depreciation, financing, ramp up, price changes or residual value. Benefits are assumed level each year.</li>
            </ul>
          </div>
        </details>
        <p className="note" id={`${uid}-disc`} style={{ margin: "0 var(--space-6) var(--space-6)" }}>
          <span className="mono">Disclaimer</span>
          <span>Results are illustrative arithmetic on the values you enter. They are not a quote, forecast or guarantee, and any real investment decision requires technical and financial validation by qualified professionals.</span>
        </p>
      </div>
    </div>
  );
}

function niceTicks(min: number, max: number) {
  const span = max - min || 1;
  const raw = span / 4; const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => span / s <= 5) ?? mag * 10;
  const out: number[] = [];
  for (let t = Math.ceil(min / step) * step; t <= max + 1e-9; t += step) out.push(Math.round(t));
  return out;
}
