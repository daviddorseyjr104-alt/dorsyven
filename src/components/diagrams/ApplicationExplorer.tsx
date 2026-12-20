"use client";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { applications, type Market } from "@/content/core";
import { AppSchematic } from "./AppSchematic";
import { Arrow } from "@/components/ui/icons";

const LABEL: Record<Market, string> = { industrial: "Industrial robotics", "life-sciences": "Life sciences" };

/** Application explorer: ARIA tabs for the market, toggle buttons for the
 *  application; the schematic + explanation update together. */
export function ApplicationExplorer({ markets = ["industrial", "life-sciences"] }: { markets?: Market[] }) {
  const [market, setMarket] = useState<Market>(markets[0]);
  const list = applications.filter((a) => a.market === market);
  const [sel, setSel] = useState(list[0].key);
  const app = applications.find((a) => a.key === sel) ?? list[0];
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const choose = (m: Market) => { setMarket(m); setSel(applications.find((a) => a.market === m)!.key); };
  const onTabKey = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const n = (i + (e.key === "ArrowRight" ? 1 : -1) + markets.length) % markets.length;
    choose(markets[n]); tabRefs.current[n]?.focus();
  };
  const accent = market === "industrial" ? "accent-ind" : "accent-sci";

  return (
    <div className={accent}>
      {markets.length > 1 && (
        <div role="tablist" aria-label="Market" className="tablist">
          {markets.map((m, i) => (
            <button key={m} ref={(el) => { tabRefs.current[i] = el; }} role="tab" id={`${uid}-tab-${m}`} aria-selected={market === m}
              aria-controls={`${uid}-panel`} tabIndex={market === m ? 0 : -1} className="tab" onClick={() => choose(m)} onKeyDown={(e) => onTabKey(e, i)}>
              {LABEL[m]}
            </button>
          ))}
        </div>
      )}
      <div className="explorer" id={`${uid}-panel`} role={markets.length > 1 ? "tabpanel" : undefined} aria-labelledby={markets.length > 1 ? `${uid}-tab-${market}` : undefined}>
        <ul className="explorer__list" aria-label={`${LABEL[market]} applications`}>
          {list.map((a, i) => (
            <li key={a.key}>
              <button type="button" aria-pressed={a.key === sel} onClick={() => setSel(a.key)}>
                <span>{a.name}</span>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="explorer__stage">
          <div className="explorer__viz">
            <div key={app.key} className="viz-enter" style={{ height: "100%" }}><AppSchematic id={app.key} /></div>
            <span className="viz-tag tag-illustrative">Schematic · illustrative</span>
          </div>
          <div className="explorer__info" aria-live="polite">
            <h3 className="h3">{app.name}</h3>
            <dl style={{ margin: 0, gridColumn: "1 / -1" }}>
              <dt className="mono">What it is</dt>
              <dd>{app.what}</dd>
            </dl>
            <div>
              <p className="mono" style={{ marginBottom: 8 }}>Often a good fit when</p>
              <ul>{app.fit.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
            <div>
              <p className="mono" style={{ marginBottom: 8 }}>What we help evaluate</p>
              <ul>{app.evaluate.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
            <a className="link-arrow" href={`/start-project?industry=${market}&application=${app.key}`} style={{ gridColumn: "1 / -1" }}>
              Discuss {app.name.toLowerCase()} <Arrow />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
