/**
 * Procedural schematics for each automation application (16:9, 640×360).
 * Line-art in the Dorsyven blueprint style; motion classes are finite and
 * disabled under prefers-reduced-motion. Decorative: meaning is in the text.
 */
import type { CSSProperties, ReactNode } from "react";

const L = "rgba(168,181,194,0.5)";
const F = "rgba(168,181,194,0.14)";
const D = "#141c38";
const T = "#a8b5c2";
const mono: CSSProperties = { font: "500 10px var(--font-mono)", letterSpacing: "0.12em", fill: "#8593a1" };
const v = (o: Record<string, string>) => o as CSSProperties;

function Frame({ children, accent, label }: { children: ReactNode; accent: string; label: string }) {
  return (
    <svg viewBox="0 0 640 360" aria-hidden style={{ ["--acc" as string]: accent }}>
      <defs>
        <pattern id="sx-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke={F} strokeWidth={0.6} /></pattern>
      </defs>
      <rect width={640} height={360} fill="url(#sx-grid)" />
      <line x1={0} y1={300} x2={640} y2={300} stroke={L} />
      {children}
      <text x={620} y={26} textAnchor="end" style={mono}>{label}</text>
    </svg>
  );
}
const Arm = ({ x, y, r0 = "-14deg", r1 = "12deg", acc }: { x: number; y: number; r0?: string; r1?: string; acc: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-40} y={0} width={80} height={14} fill={D} stroke={T} />
    <g className="sx-rot" style={v({ "--r0": r0, "--r1": r1 })}>
      <line x1={0} y1={0} x2={-20} y2={-110} stroke={T} strokeWidth={22} strokeLinecap="round" opacity={0.85} />
      <line x1={0} y1={0} x2={-20} y2={-110} stroke={D} strokeWidth={20} strokeLinecap="round" />
      <line x1={-20} y1={-110} x2={100} y2={-130} stroke={T} strokeWidth={15} strokeLinecap="round" opacity={0.85} />
      <line x1={-20} y1={-110} x2={100} y2={-130} stroke={D} strokeWidth={13} strokeLinecap="round" />
      <circle cx={0} cy={0} r={16} fill={D} stroke={T} /><circle cx={0} cy={0} r={4} fill={acc} />
      <circle cx={-20} cy={-110} r={12} fill={D} stroke={T} /><circle cx={-20} cy={-110} r={3} fill={acc} />
      <path d="M94 -122v22M106 -122v22" stroke={T} strokeWidth={3} />
    </g>
  </g>
);
const Box = ({ x, y, w = 40, h = 30, hl }: { x: number; y: number; w?: number; h?: number; hl?: string }) => <rect x={x} y={y} width={w} height={h} fill={hl ? "rgba(92,184,255,0.12)" : "#1c2850"} stroke={hl ?? T} />;
/** 96 well plate; wells are two tiled patterns (filled / empty) instead of 96 <circle>s. */
const Plate = ({ x, y, w = 120, fill = 0, acc }: { x: number; y: number; w?: number; fill?: number; acc: string }) => {
  const rd = (v: number) => Math.round(v * 100) / 100;
  const h = rd(w * 0.66), gx = rd(w / 13), gy = rd(h / 9), r = rd(w / 52);
  const id = `sxp-${x}-${y}-${w}-${fill}-${acc.replace(/[^a-z0-9]/gi, "")}`;
  const f = Math.min(fill, 12);
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <pattern id={`${id}-f`} x={gx / 2} y={gy / 2} width={gx} height={gy} patternUnits="userSpaceOnUse"><circle cx={gx / 2} cy={gy / 2} r={r} fill={acc} /></pattern>
        <pattern id={`${id}-e`} x={gx / 2} y={gy / 2} width={gx} height={gy} patternUnits="userSpaceOnUse"><circle cx={gx / 2} cy={gy / 2} r={r} fill="none" stroke={L} strokeWidth={0.6} /></pattern>
      </defs>
      <rect width={w} height={h} rx={3} fill="rgba(230,238,243,0.05)" stroke={T} />
      {f > 0 && <rect x={gx / 2} y={gy / 2} width={rd(f * gx)} height={rd(8 * gy)} fill={`url(#${id}-f)`} />}
      {f < 12 && <rect x={rd(gx / 2 + f * gx)} y={gy / 2} width={rd((12 - f) * gx)} height={rd(8 * gy)} fill={`url(#${id}-e)`} />}
    </g>
  );
};
const Conveyor = ({ x, y, w }: { x: number; y: number; w: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={14} fill={D} stroke={T} />
    {Array.from({ length: Math.floor(w / 26) }, (_, i) => <circle key={i} cx={x + 13 + i * 26} cy={y + 7} r={4} fill="none" stroke={L} />)}
  </g>
);

export function AppSchematic({ id }: { id: string }) {
  const ind = "#5a96ff", sci = "#2fe3c6";
  switch (id) {
    case "cnc-tending":
      return (
        <Frame accent={ind} label="CNC MACHINE TENDING · SCHEMATIC">
          <rect x={360} y={90} width={210} height={210} fill={D} stroke={T} />
          <rect x={380} y={115} width={120} height={110} fill="rgba(127,166,207,0.08)" stroke={L} />
          <line x1={440} y1={125} x2={440} y2={175} stroke={T} strokeWidth={3} />
          <rect x={418} y={190} width={44} height={20} fill="none" stroke={ind} />
          <rect x={515} y={115} width={38} height={60} fill="none" stroke={L} />
          <rect x={60} y={240} width={120} height={60} fill={D} stroke={T} />
          {[0, 1, 2].map((i) => <Box key={i} x={72 + i * 36} y={222} w={28} h={18} hl={i === 0 ? ind : undefined} />)}
          <Arm x={260} y={286} acc={ind} r0="-18deg" r1="16deg" />
          <text x={60} y={330} style={mono}>RAW STOCK</text><text x={360} y={330} style={mono}>MACHINE TOOL</text>
        </Frame>
      );
    case "palletizing":
      return (
        <Frame accent={ind} label="ROBOTIC PALLETIZING · SCHEMATIC">
          <Conveyor x={30} y={210} w={230} />
          {[50, 120, 190].map((x) => <Box key={x} x={x} y={180} />)}
          <rect x={400} y={286} width={180} height={14} fill={D} stroke={T} />
          {Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => <Box key={`${r}${c}`} x={404 + c * 44} y={252 - r * 34} hl={r === 3 && c === 3 ? ind : undefined} />))}
          <Arm x={320} y={286} acc={ind} r0="-30deg" r1="18deg" />
          <text x={30} y={330} style={mono}>INFEED</text><text x={400} y={330} style={mono}>PATTERN 4 × 4</text>
        </Frame>
      );
    case "packaging":
      return (
        <Frame accent={ind} label="PACKAGING AUTOMATION · SCHEMATIC">
          <Conveyor x={20} y={230} w={600} />
          <g className="sx-move" style={v({ "--dx": "90px" })}>
            {[40, 100, 160, 220].map((x) => <circle key={x} cx={x} cy={220} r={10} fill="#1c2850" stroke={T} />)}
          </g>
          <rect x={300} y={60} width={150} height={150} fill="none" stroke={L} strokeDasharray="4 4" />
          <line x1={375} y1={60} x2={375} y2={150} stroke={T} strokeWidth={4} />
          <rect x={358} y={150} width={34} height={12} fill={ind} opacity={0.8} />
          <rect x={480} y={180} width={110} height={50} fill="#1c2850" stroke={T} />
          <path d="M480 180l20-22h70l20 22" fill="none" stroke={T} />
          <text x={300} y={50} style={mono}>PICK-AND-PLACE ZONE</text><text x={480} y={330} style={mono}>CASE</text>
        </Frame>
      );
    case "material-handling":
      return (
        <Frame accent={ind} label="MATERIAL HANDLING · SCHEMATIC">
          <rect x={40} y={60} width={130} height={90} fill={D} stroke={T} /><text x={50} y={80} style={mono}>CELL A</text>
          <rect x={470} y={60} width={130} height={90} fill={D} stroke={T} /><text x={480} y={80} style={mono}>CELL B</text>
          <rect x={250} y={200} width={140} height={80} fill={D} stroke={T} /><text x={260} y={220} style={mono}>STORAGE</text>
          <path d="M105 150V250H250M390 250H535V150" fill="none" stroke={ind} strokeDasharray="3 7" />
          <g className="sx-move" style={v({ "--dx": "330px" })}>
            <rect x={110} y={236} width={44} height={26} fill="#1c2850" stroke={ind} />
            <circle cx={120} cy={266} r={4} fill={T} /><circle cx={144} cy={266} r={4} fill={T} />
          </g>
        </Frame>
      );
    case "machine-vision":
      return (
        <Frame accent={ind} label="MACHINE VISION · SCHEMATIC">
          <rect x={290} y={30} width={60} height={40} fill={D} stroke={T} /><circle cx={320} cy={70} r={8} fill={ind} />
          <path d="M320 78 180 230H460Z" fill="rgba(127,166,207,0.07)" stroke={ind} strokeDasharray="4 4" />
          <Conveyor x={60} y={240} w={520} />
          {[200, 300, 400].map((x, i) => (
            <g key={x} transform={`rotate(${[-18, 8, 30][i]} ${x + 20} 220)`}><Box x={x} y={205} h={24} /></g>
          ))}
          {[200, 300, 400].map((x) => <rect key={x} x={x - 8} y={192} width={56} height={46} fill="none" stroke={ind} className="sx-pulse" />)}
          <text x={366} y={52} style={mono}>LOCATE · READ · VERIFY</text>
        </Frame>
      );
    case "inspection":
      return (
        <Frame accent={ind} label="AUTOMATED INSPECTION · SCHEMATIC">
          <rect x={200} y={150} width={240} height={110} fill="#1c2850" stroke={T} />
          <line x1={200} y1={130} x2={440} y2={130} stroke={L} /><path d="M200 124v12M440 124v12" stroke={L} />
          <text x={320} y={122} textAnchor="middle" style={mono}>DIMENSION A</text>
          <line x1={470} y1={150} x2={470} y2={260} stroke={L} /><path d="M464 150h12M464 260h12" stroke={L} />
          <text x={482} y={208} style={mono}>B</text>
          <g className="sx-scan" style={v({ "--dy": "110px" })}><line x1={180} y1={150} x2={460} y2={150} stroke={ind} strokeWidth={2} /></g>
          <rect x={230} y={175} width={40} height={30} fill="none" stroke={ind} />
          <text x={40} y={60} style={mono}>CONSISTENT CRITERIA</text>
        </Frame>
      );
    case "lab-robotics":
      return (
        <Frame accent={sci} label="LABORATORY ROBOTICS · SCHEMATIC">
          {[60, 200, 470].map((x, i) => (
            <g key={x}><rect x={x} y={130} width={110} height={110} fill={D} stroke={T} /><text x={x + 8} y={150} style={mono}>{["READER", "INCUBATOR", "WASHER"][i]}</text></g>
          ))}
          <rect x={60} y={240} width={520} height={14} fill="rgba(230,238,243,0.06)" stroke={T} />
          <Arm x={380} y={240} acc={sci} r0="-24deg" r1="20deg" />
          <Plate x={208} y={90} w={60} acc={sci} fill={4} />
          <text x={60} y={60} style={mono}>SCHEDULED WORKCELL</text>
        </Frame>
      );
    case "liquid-handling":
      return (
        <Frame accent={sci} label="AUTOMATED LIQUID HANDLING · SCHEMATIC">
          <path d="M60 270V70H580V270" fill="none" stroke={T} strokeWidth={4} opacity={0.4} />
          <g className="sx-move" style={v({ "--dx": "220px" })}>
            <rect x={120} y={80} width={70} height={50} fill={D} stroke={T} />
            {Array.from({ length: 8 }, (_, i) => <line key={i} x1={125 + i * 8.5} y1={130} x2={125 + i * 8.5} y2={160} stroke={sci} strokeWidth={1.4} />)}
          </g>
          <Plate x={110} y={180} w={140} acc={sci} fill={8} />
          <Plate x={330} y={180} w={140} acc={sci} fill={3} />
          <rect x={490} y={190} width={70} height={80} fill={D} stroke={T} /><text x={496} y={208} style={mono}>TIPS</text>
        </Frame>
      );
    case "sample-prep":
      return (
        <Frame accent={sci} label="SAMPLE PREPARATION · SCHEMATIC">
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i}>
              <path d={`M${70 + i * 22} 150v80a8 8 0 0 0 16 0v-80`} fill="none" stroke={T} />
              <rect x={71 + i * 22} y={190} width={14} height={40} fill={sci} opacity={0.25 + (i % 4) * 0.15} />
            </g>
          ))}
          <path d="M350 190h60" stroke={L} markerEnd="url(#sx-arr)" />
          <defs><marker id="sx-arr" viewBox="0 0 8 8" refX={7} refY={4} markerWidth={8} markerHeight={8} orient="auto"><path d="M0 0l8 4-8 4" fill={T} /></marker></defs>
          <Plate x={430} y={150} w={160} acc={sci} fill={12} />
          <text x={70} y={130} style={mono}>EXTRACT · PURIFY · NORMALIZE</text>
        </Frame>
      );
    case "scientific-equipment":
      return (
        <Frame accent={sci} label="SCIENTIFIC EQUIPMENT · SCHEMATIC">
          {[{ x: 60, w: 150, n: "READER" }, { x: 245, w: 150, n: "IMAGER" }, { x: 430, w: 150, n: "CENTRIFUGE" }].map((e, i) => (
            <g key={e.n}>
              <rect x={e.x} y={140} width={e.w} height={130} fill={D} stroke={i === 1 ? sci : T} />
              <rect x={e.x + 15} y={160} width={e.w - 30} height={50} fill="none" stroke={L} />
              <text x={e.x + 15} y={250} style={mono}>{e.n}</text>
              <text x={e.x + 15} y={120} style={mono}>{`OPTION ${String.fromCharCode(65 + i)}`}</text>
            </g>
          ))}
          <text x={60} y={60} style={mono}>SPECIFICATION FIT · LIFECYCLE COST · SUPPORT</text>
        </Frame>
      );
    case "assay-automation":
      return (
        <Frame accent={sci} label="ASSAY AUTOMATION · SCHEMATIC">
          {["DISPENSE", "INCUBATE", "WASH", "READ"].map((s, i) => (
            <g key={s}>
              <rect x={40 + i * 150} y={150} width={110} height={80} fill={D} stroke={T} />
              <text x={50 + i * 150} y={170} style={mono}>{s}</text>
              {i < 3 && <path d={`M${150 + i * 150} 190h40`} stroke={sci} strokeDasharray="3 4" />}
              <text x={50 + i * 150} y={222} style={{ ...mono, fill: sci }}>{`T+${[0, 5, 65, 75][i]}`}</text>
            </g>
          ))}
          <text x={40} y={110} style={mono}>CONTROLLED TIMING · ILLUSTRATIVE MINUTES</text>
        </Frame>
      );
    case "biomanufacturing":
      return (
        <Frame accent={sci} label="BIOMANUFACTURING AUTOMATION · SCHEMATIC">
          <path d="M200 80h120v150a60 30 0 0 1-120 0Z" fill="rgba(102,208,196,0.06)" stroke={T} />
          <path d="M200 160h120" stroke={sci} opacity={0.6} />
          <line x1={260} y1={60} x2={260} y2={200} stroke={T} strokeWidth={2} /><path d="M240 200h40" stroke={T} strokeWidth={3} />
          <path d="M320 120h90v60h60" fill="none" stroke={L} />
          <rect x={470} y={150} width={110} height={70} fill={D} stroke={T} /><text x={478} y={170} style={mono}>SAMPLING</text>
          <circle cx={360} cy={120} r={7} fill={sci} className="sx-pulse" />
          <path d="M120 120h80" stroke={L} /><rect x={50} y={95} width={70} height={50} fill={D} stroke={T} /><text x={56} y={115} style={mono}>DATA</text>
        </Frame>
      );
    default:
      return null;
  }
}
