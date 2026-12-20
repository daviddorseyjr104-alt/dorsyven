/**
 * DORSYVEN custom wordmark — original stroke-built geometric letterforms.
 * Cap height 20, stroke 2.6, centre-line coordinates. Shared by the React
 * Wordmark component and scripts/build-brand-assets.mjs.
 */
export const WORDMARK_STROKE = 2.6;
export const WORDMARK_HEIGHT = 20;
export const WORDMARK_GAP = 7;

export const glyphs: Record<string, { w: number; d: string }> = {
  D: { w: 17.4, d: "M1.3 1.3V18.7H7.4A8.7 8.7 0 0 0 7.4 1.3Z" },
  O: { w: 19.6, d: "M9.8 1.3A8.5 8.7 0 1 0 9.8 18.7A8.5 8.7 0 1 0 9.8 1.3Z" },
  R: { w: 15.4, d: "M1.3 20V1.3H8.6A4.6 4.6 0 0 1 8.6 10.5H1.3M8.2 10.5L14.6 20" },
  S: { w: 15.6, d: "M15 1.3H7.9A4.35 4.35 0 0 0 7.9 10A4.35 4.35 0 0 1 7.9 18.7H0.6" },
  Y: { w: 16, d: "M0.8 0.4L8 10L15.2 0.4M8 10V20" },
  V: { w: 17, d: "M0.8 0.4L8.5 19.4L16.2 0.4" },
  E: { w: 13.6, d: "M13.6 1.3H1.3V18.7H13.6M1.3 10H11.6" },
  N: { w: 15.6, d: "M1.3 20V1.6L14.3 18.4V0" },
};

export function layoutWord(word = "DORSYVEN") {
  let x = 0;
  const parts = [...word].map((ch) => {
    const g = glyphs[ch];
    const part = { x, d: g.d };
    x += g.w + WORDMARK_GAP;
    return part;
  });
  return { parts, width: x - WORDMARK_GAP };
}

/** Articulated "D" monogram on a 48-unit grid: a fixed spine, a separate
 *  arc body (the moving link) and a centre axis (the joint / the cell). */
export const MONOGRAM = {
  viewBox: "0 0 48 48",
  spine: "M7 6H14V42H7Z",
  arc: "M18 6H24A18 18 0 0 1 24 42H18V35H24A11 11 0 0 0 24 13H18Z",
  axis: { cx: 24, cy: 24, r: 3.6 },
};
