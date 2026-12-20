# Asset and licence register

Last reviewed: 19 December 2026. Update this file whenever an asset or dependency is added.

## Original assets (owned by Dorsyven Industries)

These were created for this project and contain no third-party material.

| Asset | Location | Notes |
|---|---|---|
| DORSYVEN wordmark (custom stroke-built letterforms) | `src/lib/brand/glyphs.ts` → `public/brand/wordmark-*.svg` | Drawn as geometry; not derived from any font |
| "Articulated D" monogram | `src/lib/brand/glyphs.ts` → `public/brand/monogram-*.svg`, `src/app/icon.svg` | |
| Lockups, app icon, Open Graph image | `public/brand/`, `src/app/opengraph-image.tsx` | OG image is rendered at build time from the same geometry |
| 3D scene: robot arm, microplate, lab deck, gantry, molecular model, grid shader, particles | `src/components/three/progressScene.ts` | Procedural geometry only; no external models, textures or HDRIs |
| Technical illustrations, application schematics, vision plates, lab workflow, process and network diagrams | `src/components/diagrams/` | Hand-authored SVG |
| Icon set | `src/components/ui/icons.tsx` | Original 24px line icons |
| All website copy and Insights articles | `src/content/` | Factual references are cited in the articles |

The site contains **no photographs** and **no third-party logos**. The brief asked for clean scientific photography on the life sciences page. That was not used because no licensed images were available; procedural 3D and original illustration are used instead. If photography is added later, record its source, licence, model and property releases here, and make sure it does not imply that a facility or equipment belongs to Dorsyven.

## Fonts

Self-hosted at build time by `next/font`, so no runtime requests go to Google.

| Font | Use | Licence |
|---|---|---|
| Geist | Sans: UI and headings | SIL Open Font License 1.1 |
| Geist Mono | Technical labels | SIL Open Font License 1.1 |
| Instrument Serif (italic) | Editorial accents | SIL Open Font License 1.1 |

## Software dependencies

| Package | Licence | Scope |
|---|---|---|
| next | MIT | runtime |
| react, react-dom | MIT | runtime |
| three (including `examples/jsm` RoomEnvironment and RoundedBoxGeometry) | MIT | runtime |
| zod | MIT | runtime |
| server-only | MIT | runtime (build guard) |
| typescript, @types/* | Apache-2.0 / MIT | development |
| @playwright/test | Apache-2.0 | development |
| @axe-core/playwright, axe-core | MPL-2.0 | development only; not shipped |

Lighthouse was run temporarily through `npx` for measurement and is not a project dependency.

## Third-party references

The Insights articles link to public pages of ISO, A3, OSHA, SLAS, the SiLA Consortium and the U.S. eCFR. Those are citations only; no third-party content is reproduced.
