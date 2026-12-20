/** Original 24px line icon set. 1.5px stroke, square caps, engineering feel. */
import type { SVGProps } from "react";
type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({ width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "square" as const, "aria-hidden": true, ...p });

export const Arrow = (p: P) => (<svg {...base({ width: 16, height: 16, viewBox: "0 0 16 16", ...p })}><path d="M2 8h11M9 4l4 4-4 4" /></svg>);
export const Chevron = (p: P) => (<svg {...base({ width: 12, height: 12, viewBox: "0 0 12 12", ...p })}><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>);
export const Plus = (p: P) => (<svg {...base({ width: 18, height: 18, viewBox: "0 0 18 18", ...p })}><path d="M9 3v12M3 9h12" /></svg>);
export const IconArm = (p: P) => (<svg {...base(p)}><path d="M4 21h8M8 21v-3M8 18l3-7 6-3" /><circle cx="11" cy="11" r="1.6" /><circle cx="17" cy="8" r="1.6" /><path d="M18.5 9.5 21 12M17 6V3" /></svg>);
export const IconFlask = (p: P) => (<svg {...base(p)}><path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3" /><path d="M7 15h10" /></svg>);
export const IconSearch = (p: P) => (<svg {...base(p)}><circle cx="10.5" cy="10.5" r="6" /><path d="m15 15 5.5 5.5" /><path d="M8 10.5h5" /></svg>);
export const IconScale = (p: P) => (<svg {...base(p)}><path d="M12 3v18M6 21h12M4 7h16" /><path d="M4 7 2 13h4L4 7ZM20 7l-2 6h4l-2-6Z" /></svg>);
export const IconNodes = (p: P) => (<svg {...base(p)}><rect x="3" y="3" width="6" height="6" /><rect x="15" y="3" width="6" height="6" /><rect x="9" y="15" width="6" height="6" /><path d="M6 9v3h12V9M12 12v3" /></svg>);
export const IconGauge = (p: P) => (<svg {...base(p)}><path d="M3 17a9 9 0 1 1 18 0" /><path d="m12 17 4-6" /><path d="M3 21h18" /></svg>);
export const IconSource = (p: P) => (<svg {...base(p)}><rect x="3" y="4" width="18" height="12" /><path d="M3 8h18M8 20h8M12 16v4" /></svg>);
export const IconCoord = (p: P) => (<svg {...base(p)}><circle cx="12" cy="12" r="3" /><circle cx="4" cy="5" r="1.5" /><circle cx="20" cy="5" r="1.5" /><circle cx="4" cy="19" r="1.5" /><circle cx="20" cy="19" r="1.5" /><path d="m5.2 6.2 4.6 4.1M18.8 6.2l-4.6 4.1M5.2 17.8l4.6-4.1M18.8 17.8l-4.6-4.1" /></svg>);
export const IconOptimize = (p: P) => (<svg {...base(p)}><path d="M3 20h18M5 16l4-5 4 3 6-8" /><path d="M15 6h4v4" /></svg>);
export const IconFactory = (p: P) => (<svg {...base(p)}><path d="M3 21V10l5 3V10l5 3V5h3l1 6h4v10H3Z" /><path d="M7 17h2M12 17h2M17 17h1" /></svg>);
export const IconIntegrator = (p: P) => (<svg {...base(p)}><rect x="3" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><path d="M10 6.5h4.5V14M14 17.5H9.5V10" /></svg>);
export const IconInstrument = (p: P) => (<svg {...base(p)}><rect x="4" y="7" width="16" height="12" /><path d="M8 7V4h8v3M8 12h3M8 15h8" /><circle cx="16" cy="12" r="1" /></svg>);
export const IconEngineer = (p: P) => (<svg {...base(p)}><path d="M4 20 20 4M6 4l14 14M4 4h4M4 4v4M20 20h-4M20 20v-4" /></svg>);
export const IconChip = (p: P) => (<svg {...base(p)}><rect x="6" y="6" width="12" height="12" /><rect x="9.5" y="9.5" width="5" height="5" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></svg>);
export const IconTruck = (p: P) => (<svg {...base(p)}><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7" /><circle cx="6" cy="18" r="1.8" /><circle cx="17" cy="18" r="1.8" /></svg>);
export const IconShield = (p: P) => (<svg {...base(p)}><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></svg>);
