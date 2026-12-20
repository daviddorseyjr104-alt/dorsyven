/**
 * Original Dorsyven technical illustrations (hand-authored SVG).
 * All are decorative (aria-hidden) unless a title is passed; meaning is always
 * carried by adjacent text. Conceptual artwork is labelled "Illustrative".
 */
import type { ReactNode } from "react";

const C = {
  line: "rgba(168,181,194,0.42)",
  faint: "rgba(168,181,194,0.16)",
  ti: "#a8b5c2",
  dark: "#141c38",
  blue: "#5cb8ff",
  ind: "#5a96ff",
  sci: "#2fe3c6",
  white: "#f4f7fa",
};
const mono = { fontFamily: "var(--font-mono), monospace", fontSize: 11, letterSpacing: "0.12em", fill: C.ti } as const;

function Svg({ vb, children, className, title, slice }: { vb: string; children: ReactNode; className?: string; title?: string; slice?: boolean }) {
  return (
    <svg viewBox={vb} className={className} preserveAspectRatio={slice ? "xMidYMid slice" : "xMidYMid meet"} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {children}
    </svg>
  );
}

/** Round computed coordinates to 2 dp: invisible at these sizes, and keeps the HTML small. */
const r2 = (v: number) => Math.round(v * 100) / 100;

/** Outlined thick member (engineering link) drawn as two stacked strokes. */
function Link({ x1, y1, x2, y2, w, fill = C.dark, stroke = C.ti }: { x1: number; y1: number; x2: number; y2: number; w: number; fill?: string; stroke?: string }) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={w + 2} strokeLinecap="round" opacity={0.75} />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={fill} strokeWidth={w} strokeLinecap="round" />
    </g>
  );
}
function Joint({ cx, cy, r, accent = C.blue }: { cx: number; cy: number; r: number; accent?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={C.dark} stroke={C.ti} strokeWidth={1.2} />
      <circle cx={cx} cy={cy} r={r * 0.55} fill="none" stroke={accent} strokeWidth={1} opacity={0.9} />
      <circle cx={cx} cy={cy} r={2.2} fill={accent} />
    </g>
  );
}
function Callout({ x, y, tx, ty, label }: { x: number; y: number; tx: number; ty: number; label: string }) {
  return (
    <g>
      <polyline points={`${x},${y} ${tx},${ty} ${tx + (tx > x ? 40 : -40)},${ty}`} fill="none" stroke={C.line} strokeWidth={1} />
      <circle cx={x} cy={y} r={2.5} fill={C.blue} />
      <text x={tx + (tx > x ? 46 : -46)} y={ty + 4} textAnchor={tx > x ? "start" : "end"} style={mono}>{label}</text>
    </g>
  );
}
function Grid({ w, h, step = 40, id }: { w: number; h: number; step?: number; id: string }) {
  return (
    <>
      <defs>
        <pattern id={id} width={step} height={step} patternUnits="userSpaceOnUse">
          <path d={`M${step} 0H0V${step}`} fill="none" stroke={C.faint} strokeWidth={0.6} />
        </pattern>
      </defs>
      <rect width={w} height={h} fill={`url(#${id})`} />
    </>
  );
}
/**
 * Microplate. Wells are drawn with two tiled <pattern>s (filled / empty) rather than one
 * <circle> per well: same picture, ~300 bytes instead of ~15 KB of HTML + RSC payload per plate.
 * Pattern ids are derived from the plate's own parameters so each plate is self-contained.
 */
function Plate({ x, y, w = 128, cols = 12, rows = 8, fill = 0, color = C.sci }: { x: number; y: number; w?: number; cols?: number; rows?: number; fill?: number; color?: string }) {
  const h = r2(w * 0.67), gx = r2(w / (cols + 1)), gy = r2(h / (rows + 1));
  const r = r2(Math.min(gx, gy) * 0.32);
  const id = `plate-${x}-${y}-${w}-${cols}-${rows}-${fill}`;
  const filled = Math.min(fill, cols);
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <pattern id={`${id}-f`} x={gx / 2} y={gy / 2} width={gx} height={gy} patternUnits="userSpaceOnUse">
          <circle cx={gx / 2} cy={gy / 2} r={r} fill={color} opacity={0.85} />
        </pattern>
        <pattern id={`${id}-e`} x={gx / 2} y={gy / 2} width={gx} height={gy} patternUnits="userSpaceOnUse">
          <circle cx={gx / 2} cy={gy / 2} r={r} fill="none" stroke={C.line} strokeWidth={0.7} />
        </pattern>
      </defs>
      <rect width={w} height={h} rx={4} fill="rgba(230,238,243,0.06)" stroke={C.ti} strokeWidth={1} />
      {filled > 0 && <rect x={gx / 2} y={gy / 2} width={filled * gx} height={rows * gy} fill={`url(#${id}-f)`} />}
      {filled < cols && <rect x={gx / 2 + filled * gx} y={gy / 2} width={(cols - filled) * gx} height={rows * gy} fill={`url(#${id}-e)`} />}
    </g>
  );
}
function Helix({ x, y, h = 220, r = 34, n = 16, color = C.sci }: { x: number; y: number; h?: number; r?: number; n?: number; color?: string }) {
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 3.2;
    return { y: r2(y - (i / (n - 1)) * h), x1: r2(x + Math.cos(a) * r), x2: r2(x - Math.cos(a) * r), d: Math.sin(a) };
  });
  return (
    <g>
      {pts.map((p, i) => <line key={`b${i}`} x1={p.x1} y1={p.y} x2={p.x2} y2={p.y} stroke={color} strokeWidth={1} opacity={0.35} />)}
      <polyline points={pts.map((p) => `${p.x1},${p.y}`).join(" ")} fill="none" stroke={color} strokeWidth={1.2} opacity={0.7} />
      <polyline points={pts.map((p) => `${p.x2},${p.y}`).join(" ")} fill="none" stroke={color} strokeWidth={1.2} opacity={0.7} />
      {pts.map((p, i) => (
        <g key={`a${i}`}>
          <circle cx={p.x1} cy={p.y} r={r2(4.5 + p.d * 1.5)} fill={color} opacity={r2(0.6 + p.d * 0.3)} />
          <circle cx={p.x2} cy={p.y} r={r2(4.5 - p.d * 1.5)} fill={C.white} opacity={r2(0.5 - p.d * 0.25)} />
        </g>
      ))}
    </g>
  );
}

/** FIG. 01 — articulated arm, side elevation (hero fallback / about). */
export function ArmBlueprint({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 1000 600" className={className}>
      <Grid w={1000} h={600} id="g-arm" />
      <path d="M320 520 A330 330 0 0 1 980 520" fill="none" stroke={C.blue} strokeDasharray="4 6" opacity={0.5} />
      <line x1={40} y1={520} x2={960} y2={520} stroke={C.line} />
      <rect x={560} y={496} width={180} height={24} fill={C.dark} stroke={C.ti} />
      <rect x={592} y={452} width={116} height={44} fill={C.dark} stroke={C.ti} />
      <Link x1={650} y1={440} x2={520} y2={250} w={44} />
      <Link x1={520} y1={250} x2={770} y2={196} w={28} />
      <Joint cx={650} cy={440} r={38} />
      <Joint cx={520} cy={250} r={30} />
      <Joint cx={770} cy={196} r={18} />
      <rect x={756} y={214} width={28} height={16} fill={C.dark} stroke={C.ti} />
      <path d="M752 230v34M788 230v34" stroke={C.ti} strokeWidth={4} />
      <rect x={830} y={404} width={120} height={116} fill={C.dark} stroke={C.ti} />
      <Plate x={826} y={384} w={128} cols={12} rows={2} />
      <Callout x={650} y={440} tx={430} ty={470} label="J2 SHOULDER" />
      <Callout x={520} y={250} tx={380} ty={180} label="J3 ELBOW" />
      <Callout x={770} y={196} tx={860} ty={120} label="J4 WRIST" />
      <Callout x={650} y={474} tx={820} ty={560} label="J1 BASE ROTATION" />
      <text x={40} y={40} style={mono}>FIG. 01 · ARTICULATED ARM / SIDE ELEVATION</text>
      <text x={40} y={58} style={{ ...mono, fill: "rgba(168,181,194,0.6)" }}>ILLUSTRATIVE · NOT A DORSYVEN PRODUCT</text>
    </Svg>
  );
}

/** FIG. 02 — laboratory deck, liquid handling and molecular structure. */
export function LabBlueprint({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 1000 600" className={className}>
      <Grid w={1000} h={600} id="g-lab" />
      <line x1={40} y1={500} x2={960} y2={500} stroke={C.line} />
      <rect x={300} y={430} width={560} height={16} fill="rgba(230,238,243,0.08)" stroke={C.ti} />
      <path d="M320 446v54M840 446v54" stroke={C.line} strokeWidth={4} />
      <path d="M330 430V250h500v180" fill="none" stroke={C.ti} strokeWidth={6} opacity={0.5} />
      <rect x={520} y={262} width={76} height={56} fill={C.dark} stroke={C.ti} />
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={526 + i * 9} y1={318} x2={526 + i * 9} y2={350} stroke={C.sci} strokeWidth={1.4} />)}
      <Plate x={380} y={372} w={128} fill={12} />
      <Plate x={540} y={372} w={128} fill={7} />
      <Plate x={700} y={372} w={128} fill={0} />
      <Helix x={180} y={470} h={300} r={40} n={20} />
      <Callout x={558} y={290} tx={640} ty={190} label="8 CHANNEL HEAD" />
      <Callout x={444} y={400} tx={380} ty={560} label="96 WELL PLATE" />
      <Callout x={180} y={300} tx={240} ty={150} label="MOLECULAR MODEL" />
      <text x={40} y={40} style={mono}>FIG. 02 · AUTOMATED LIQUID HANDLING DECK</text>
      <text x={40} y={58} style={{ ...mono, fill: "rgba(168,181,194,0.6)" }}>ILLUSTRATIVE · NOT A DORSYVEN FACILITY</text>
    </Svg>
  );
}

/** Mission pillars: intelligence / physical systems / science. */
export function PillarIntelligence() {
  const nodes = [[40, 90], [110, 40], [110, 140], [190, 70], [190, 120], [260, 90]];
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 5], [4, 5]];
  return (
    <Svg vb="0 0 300 180" className="draw">
      {edges.map(([a, b], i) => <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={C.line} style={{ ["--len" as string]: 200 }} />)}
      {nodes.map(([x, y], i) => <rect key={i} x={x - 6} y={y - 6} width={12} height={12} fill={i === 5 ? C.blue : C.dark} stroke={C.ti} />)}
      <text x={8} y={172} style={mono}>DATA → DECISION</text>
    </Svg>
  );
}
export function PillarPhysical() {
  return (
    <Svg vb="0 0 300 180">
      <line x1={10} y1={160} x2={290} y2={160} stroke={C.line} />
      <rect x={100} y={146} width={70} height={14} fill={C.dark} stroke={C.ti} />
      <Link x1={135} y1={140} x2={100} y2={70} w={18} />
      <Link x1={100} y1={70} x2={200} y2={52} w={12} />
      <Joint cx={135} cy={140} r={13} /><Joint cx={100} cy={70} r={11} /><Joint cx={200} cy={52} r={7} />
      <path d="M195 60v18M205 60v18" stroke={C.ti} strokeWidth={2.5} />
      <rect x={186} y={118} width={34} height={28} fill="none" stroke={C.blue} strokeDasharray="3 3" />
      <text x={8} y={20} style={mono}>MECHANISM</text>
    </Svg>
  );
}
export function PillarScience() {
  return (
    <Svg vb="0 0 300 180">
      <Plate x={150} y={70} w={130} fill={6} />
      <Helix x={70} y={165} h={140} r={22} n={12} />
      <text x={8} y={20} style={mono}>EXPERIMENT</text>
    </Svg>
  );
}

/** Industry portal art — robotic manufacturing cell. */
export function PortalIndustrialArt() {
  return (
    <Svg vb="0 0 700 640" slice>
      <rect width={700} height={640} fill="#0b1118" />
      <radialGradient id="pi-glow" cx="0.6" cy="0.35" r="0.6"><stop offset="0" stopColor={C.ind} stopOpacity={0.18} /><stop offset="1" stopColor={C.ind} stopOpacity={0} /></radialGradient>
      <rect width={700} height={640} fill="url(#pi-glow)" />
      {Array.from({ length: 13 }, (_, i) => <line key={i} x1={350} y1={240} x2={-250 + i * 100} y2={640} stroke={C.faint} />)}
      {Array.from({ length: 7 }, (_, i) => { const y = 260 + i * i * 9 + i * 20; return <line key={`h${i}`} x1={0} y1={y} x2={700} y2={y} stroke={C.faint} />; })}
      {/* CNC machine */}
      <rect x={420} y={150} width={220} height={210} fill={C.dark} stroke={C.ti} />
      <rect x={440} y={176} width={130} height={110} fill="rgba(127,166,207,0.08)" stroke={C.line} />
      <rect x={585} y={176} width={38} height={60} fill="none" stroke={C.line} />
      {[0, 1, 2].map((i) => <rect key={i} x={590} y={246 + i * 12} width={28} height={6} fill={i === 0 ? C.ind : C.line} />)}
      <line x1={505} y1={196} x2={505} y2={240} stroke={C.ti} strokeWidth={3} />
      <rect x={480} y={250} width={50} height={22} fill="none" stroke={C.ind} />
      {/* conveyor */}
      <rect x={40} y={330} width={300} height={18} fill={C.dark} stroke={C.ti} />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={52 + i * 31} cy={339} r={5} fill="none" stroke={C.line} />)}
      {[60, 140, 220].map((x) => <rect key={x} x={x} y={300} width={44} height={30} fill="#1c2850" stroke={C.ti} />)}
      {/* arm */}
      <rect x={250} y={410} width={110} height={20} fill={C.dark} stroke={C.ti} />
      <g transform="translate(305 400)">
        <g className="anim-arm">
          <Link x1={0} y1={0} x2={-40} y2={-130} w={30} />
          <g transform="translate(-40 -130)">
            <Link x1={0} y1={0} x2={150} y2={-30} w={20} />
            <Joint cx={0} cy={0} r={18} />
            <Joint cx={150} cy={-30} r={11} />
            <path d="M144 -18v24M156 -18v24" stroke={C.ti} strokeWidth={3} />
          </g>
          <Joint cx={0} cy={0} r={24} accent={C.ind} />
        </g>
      </g>
    </Svg>
  );
}

/** Industry portal art — automated laboratory. */
export function PortalLabArt() {
  return (
    <Svg vb="0 0 700 640" slice>
      <rect width={700} height={640} fill="#0a1316" />
      <radialGradient id="pl-glow" cx="0.45" cy="0.35" r="0.6"><stop offset="0" stopColor={C.sci} stopOpacity={0.16} /><stop offset="1" stopColor={C.sci} stopOpacity={0} /></radialGradient>
      <rect width={700} height={640} fill="url(#pl-glow)" />
      <Grid w={700} h={640} id="g-pl" step={32} />
      <rect x={60} y={370} width={580} height={14} fill="rgba(230,238,243,0.1)" stroke={C.ti} />
      <path d="M90 370V150h520v220" fill="none" stroke={C.ti} strokeWidth={5} opacity={0.45} />
      <g className="anim-pipette">
        <rect x={190} y={160} width={60} height={50} fill={C.dark} stroke={C.ti} />
        {Array.from({ length: 8 }, (_, i) => <line key={i} x1={194 + i * 7.4} y1={210} x2={194 + i * 7.4} y2={238} stroke={C.sci} strokeWidth={1.3} />)}
      </g>
      <Plate x={150} y={290} w={130} fill={9} />
      <Plate x={300} y={290} w={130} fill={4} />
      <Plate x={450} y={290} w={130} fill={0} />
      {/* plate hotel */}
      <rect x={560} y={150} width={60} height={130} fill={C.dark} stroke={C.ti} />
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={566} y1={164 + i * 14} x2={614} y2={164 + i * 14} stroke={C.line} />)}
      <Helix x={120} y={140} h={110} r={16} n={10} />
    </Svg>
  );
}

/** Future vision plates — conceptual. */
export function VisionFactory() {
  return (
    <Svg vb="0 0 320 260" slice>
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, c) => (
        <rect key={`${r}${c}`} x={20 + c * 60} y={40 + r * 50} width={40} height={30} fill={C.dark} stroke={C.line} />
      )))}
      <path d="M10 85H310M10 135H310M10 185H310" stroke={C.ind} strokeDasharray="3 7" opacity={0.7} />
      {[[70, 85], [190, 135], [130, 185]].map(([x, y], i) => <rect key={i} x={x - 6} y={y - 4} width={12} height={8} fill={C.blue} />)}
    </Svg>
  );
}
export function VisionLab() {
  return (
    <Svg vb="0 0 320 260" slice>
      <line x1={10} y1={60} x2={310} y2={60} stroke={C.ti} strokeWidth={3} opacity={0.5} />
      {[40, 120, 200].map((x, i) => (
        <g key={x}>
          <rect x={x} y={80} width={70} height={130} fill={C.dark} stroke={C.line} />
          {Array.from({ length: 7 }, (_, j) => <line key={j} x1={x + 8} y1={96 + j * 16} x2={x + 62} y2={96 + j * 16} stroke={j === i + 2 ? C.sci : C.line} />)}
        </g>
      ))}
      <rect x={150} y={50} width={24} height={18} fill={C.sci} opacity={0.8} />
    </Svg>
  );
}
export function VisionMachine() {
  return (
    <Svg vb="0 0 320 260" slice>
      <rect x={80} y={70} width={160} height={130} fill={C.dark} stroke={C.ti} />
      <circle cx={160} cy={135} r={36} fill="none" stroke={C.line} />
      <circle cx={160} cy={135} r={18} fill="none" stroke={C.blue} />
      {[[80, 70], [240, 70], [80, 200], [240, 200], [160, 70]].map(([x, y], i) => (
        <g key={i}><circle cx={x} cy={y} r={5} fill={C.blue} /><circle cx={x} cy={y} r={14} fill="none" stroke={C.blue} opacity={0.3} /></g>
      ))}
      <path d="M240 70 290 30M80 200 30 240" stroke={C.line} strokeDasharray="2 4" />
    </Svg>
  );
}
export function VisionDiscovery() {
  const pts = Array.from({ length: 22 }, (_, i) => [40 + ((i * 97) % 240), 40 + ((i * 53) % 180)]);
  return (
    <Svg vb="0 0 320 260" slice>
      {pts.map(([x, y], i) => i > 0 && <line key={`l${i}`} x1={x} y1={y} x2={pts[Math.floor((i - 1) / 2)][0]} y2={pts[Math.floor((i - 1) / 2)][1]} stroke={C.sci} opacity={0.3} />)}
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 7 : 4} fill={i % 4 === 0 ? C.sci : C.white} opacity={i % 4 === 0 ? 0.8 : 0.45} />)}
    </Svg>
  );
}
export function VisionManufacturing() {
  return (
    <Svg vb="0 0 320 260" slice>
      {Array.from({ length: 14 }, (_, i) => (
        <path key={i} d={`M${90 + i * 2} ${210 - i * 9}h${140 - i * 4}`} stroke={i === 13 ? C.blue : C.line} strokeWidth={6} />
      ))}
      <path d="M160 30v52" stroke={C.ti} strokeWidth={3} />
      <path d="M150 82h20l-10 12Z" fill={C.blue} />
      <line x1={60} y1={216} x2={260} y2={216} stroke={C.ti} />
    </Svg>
  );
}
