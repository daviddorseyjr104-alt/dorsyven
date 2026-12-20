# DORSYVEN brand system

## Idea

**Engineering human progress.** The identity pairs the precision of an engineering drawing with the calm of a scientific institution: hairline grids, registration marks, monospace annotations and restrained colour, with one editorial serif accent for the human dimension.

## Logo

- **Monogram, the "Articulated D":** a fixed spine and a separate arc body, like a robot's base and moving link, around a single axis point that reads both as a joint and as a cell. It sits on a 48-unit grid with a 4-unit separation (`src/lib/brand/glyphs.ts`).
- **Wordmark:** custom stroke-built capitals (cap height 20, stroke 2.6, letter gap 7). The geometric S, built from two arcs, is the signature letter.
- **Files** in `public/brand/`: `monogram-{light,dark,mono-black,mono-white}.svg`, `wordmark-{light,dark}.svg`, `lockup-{light,dark}.svg`, `app-icon.svg`. Regenerate them with `npm run brand:build`.
- **Clear space:** at least the axis-dot diameter × 2 around the monogram.
- **Minimum size:** monogram 16 px (favicon tested); wordmark 12 px cap height.
- **Don't:** recolour the spine and the arc differently, add gradients or shadows, set the wordmark in a font, or place it on busy imagery without a scrim.

## Colour

| Token | Hex | Role |
|---|---|---|
| Deep space | `#0A0F1F` | Primary background (indigo-tinted, brighter than pure black) |
| Panel indigo | `#111833` | Panels |
| Steel indigo | `#2A3866` | Structure, inactive states |
| Text 2 / Text 3 | `#B8C3D9` / `#95A2BF` | Secondary text (10.8 : 1 and 7.5 : 1 on the background) |
| Arctic blue | `#5CB8FF` | Brand accent, focus, active states |
| Scientific white | `#F4F7FA` | Primary text |
| Industrial azure | `#5A96FF` | Industrial robotics context |
| Science mint | `#2FE3C6` | Life sciences context |
| Future violet | `#A58BFF` | AI, the future vision |
| Human warm | `#FF8F5E` → `#FFC35C` | Primary actions, human words in headlines |
| Paper | `#F4F3EF` | Light sections (accents `#1565C8` blue, `#6A45D9` violet) |
| Chart positive / negative | `#4AA3E3` / `#D66F4C` | Re-validated for colour-vision deficiency on `#0A0F1F` |

### Colour and meaning

Each colour has one job, chosen from widely shared associations, so visitors read the site's structure through colour before they read the words:

- **Blue: trust and precision.** The core brand and industrial robotics. Buyers spending real money should feel the company is steady and exact.
- **Mint and teal: health, clarity, growth.** Life sciences. Fresh and clinical without being cold.
- **Violet: imagination and the future.** AI, the intelligence layer and the future vision.
- **Warm coral to amber: human warmth and energy.** Reserved for actions (Start a Project) and for the human half of headlines ("human progress", "automate next?"). The technology is cool; the people and the decision to act are warm. That contrast is the brand's story.

Rules: warm is never used for decoration, so it always means "act here" or "people". Text never relies on colour alone, and every colour used for text passes WCAG AA on its background.

## Typography

- **Geist** for headlines and body. Display sizes use tight tracking (−0.045em).
- **Instrument Serif Italic** for one emphasised phrase per headline at most ("*human progress.*").
- **Geist Mono** in uppercase with 0.12–0.14em tracking for labels, figure captions and data.

## Motifs

- **Blueprint grid:** a 64 px hairline grid on hero and CTA areas.
- **Registration marks:** corner ticks on framed diagrams (`.frame`).
- **Figure captions:** "FIG. 01 — …" plus an explicit "Illustrative" tag on every conceptual visual.
- **Numbered sections:** "01 — Mission".

## Motion

- Easing: `cubic-bezier(0.16, 1, 0.3, 1)`. Durations: 160, 320 and 700 ms.
- Motion explains a mechanism or a sequence; it is never decoration alone.
- Native scroll is never hijacked. Decorative loops stop within 5 s. The WebGL scene has a Pause control. `prefers-reduced-motion` turns motion off.

## Depth and rhythm (added after design review)

- **Paper sections** (`.theme-light`, `#f1f0eb`): used once per long page to break the dark rhythm: the homepage mission, plus one card grid each on Industrial Robotics, Life Sciences, About and Technology. Do not use two in a row. Only put components that use colour tokens (feature grids, text, buttons) on paper; illustrations with hard-coded dark fills stay on dark sections.
- **Spotlight cards** (`.spot`): a cursor-following glow and lit 1px border on interactive cards. One delegated listener (`Spotlight.tsx`); mouse and pen only; off under reduced motion.
- **Colour fields** (`.aurora`, `.aurora--strong`): static radial glows in the brand blue and teal behind page heroes, the partnership section and closing calls to action. No ambient motion.
- **Gradient serif accents:** italic serif words in large headings use a white → ice-blue → teal gradient (white → pale cyan → teal on Life Sciences). On paper they become solid `#1f6fa8`.
- **Scroll-lit statement** (`ScrollWords.tsx`): words brighten as the statement scrolls through the viewport. Dim words keep at least 3:1 contrast, the full text is always present, and it is fully lit under reduced motion.
- **Capability band** (`CapabilityBand.tsx`): two rows of real application names that drift only as the user scrolls (CSS scroll-driven animation), so they need no pause control. Static where unsupported.

