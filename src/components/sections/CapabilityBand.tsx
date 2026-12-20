import { applications } from "@/content/core";

/**
 * Two large-type rows of the applications Dorsyven helps evaluate, drifting in opposite
 * directions as the band scrolls through the viewport (CSS scroll-driven animation:
 * no JavaScript, and it only moves when the user scrolls, so no pause control is needed).
 * Browsers without scroll timelines, and reduced-motion users, see static rows.
 * Decorative repetition of content listed elsewhere, so it is hidden from assistive tech
 * and summarised by a visually hidden sentence.
 */
export function CapabilityBand() {
  const ind = applications.filter((a) => a.market === "industrial").map((a) => a.name);
  const sci = applications.filter((a) => a.market === "life-sciences").map((a) => a.name);
  const row = (items: string[], cls: string) => (
    <div className={`band__row ${cls}`} aria-hidden>
      {[...items, ...items].map((n, i) => (
        <span key={i} className={i % 2 ? "band__item band__item--outline" : "band__item"}>{n}<i className="band__sep" /></span>
      ))}
    </div>
  );
  return (
    <section className="band" aria-label="Applications we help evaluate">
      <p className="visually-hidden">Applications we help evaluate include {[...ind, ...sci].join(", ")}.</p>
      {row(ind, "band__row--ind")}
      {row(sci, "band__row--sci")}
    </section>
  );
}
