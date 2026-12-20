// Generates static SVG brand assets in public/brand from src/lib/brand/glyphs.ts.
// Usage: npm run brand:build   (Node >= 23 strips TypeScript types natively)
import { writeFileSync, mkdirSync } from "node:fs";
import { layoutWord, MONOGRAM, WORDMARK_STROKE } from "../src/lib/brand/glyphs.ts";

const out = new URL("../public/brand/", import.meta.url);
mkdirSync(out, { recursive: true });

const mono = (fill, axis = fill) =>
  `<path d="${MONOGRAM.spine}" fill="${fill}"/><path d="${MONOGRAM.arc}" fill="${fill}"/><circle cx="${MONOGRAM.axis.cx}" cy="${MONOGRAM.axis.cy}" r="${MONOGRAM.axis.r}" fill="${axis}"/>`;
const word = (stroke, dx, dy, scale) => {
  const { parts } = layoutWord();
  return `<g transform="translate(${dx} ${dy}) scale(${scale})" fill="none" stroke="${stroke}" stroke-width="${WORDMARK_STROKE}" stroke-linejoin="miter" stroke-linecap="butt">${parts
    .map((p) => `<path transform="translate(${p.x.toFixed(2)} 0)" d="${p.d}"/>`)
    .join("")}</g>`;
};
const { width } = layoutWord();
const svg = (w, h, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;

const files = {
  "monogram-light.svg": svg(48, 48, mono("#F4F7FA", "#5CB8FF"), "Dorsyven monogram"),
  "monogram-dark.svg": svg(48, 48, mono("#0A0F1F", "#1E7BE0"), "Dorsyven monogram"),
  "monogram-mono-black.svg": svg(48, 48, mono("#000"), "Dorsyven monogram"),
  "monogram-mono-white.svg": svg(48, 48, mono("#fff"), "Dorsyven monogram"),
  "wordmark-light.svg": svg(Math.ceil(width + 2), 22, word("#F4F7FA", 1, 1, 1), "DORSYVEN"),
  "wordmark-dark.svg": svg(Math.ceil(width + 2), 22, word("#0A0F1F", 1, 1, 1), "DORSYVEN"),
  "lockup-light.svg": svg(Math.ceil(64 + width * 0.9 + 4), 48, `<g>${mono("#F4F7FA", "#5CB8FF")}</g>` + word("#F4F7FA", 62, 15, 0.9), "Dorsyven Industries"),
  "lockup-dark.svg": svg(Math.ceil(64 + width * 0.9 + 4), 48, `<g>${mono("#0A0F1F", "#1E7BE0")}</g>` + word("#0A0F1F", 62, 15, 0.9), "Dorsyven Industries"),
  "app-icon.svg": svg(64, 64, `<rect width="64" height="64" rx="12" fill="#0A0F1F"/><g transform="translate(8 8)">${mono("#F4F7FA", "#5CB8FF")}</g>`, "Dorsyven"),
};
for (const [name, content] of Object.entries(files)) writeFileSync(new URL(name, out), content);
writeFileSync(new URL("../src/app/icon.svg", import.meta.url), files["app-icon.svg"]);
console.log("Wrote", Object.keys(files).length, "brand assets");
