import type { Metadata } from "next";
import { PageHero, SectionHead, CtaBand } from "@/components/ui/Blocks";
import { Button } from "@/components/ui/Button";
import { IndustryPortals } from "@/components/sections/Shared";
import { markets } from "@/content/core";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Industries", description: "Dorsyven Industries serves two markets: industrial robotics for manufacturers and laboratory automation for life sciences organizations.", path: "/industries" });

export default function IndustriesPage() {
  const rows: [string, readonly string[], readonly string[]][] = [
    ["Who we serve", markets.industrial.customers, markets["life-sciences"].customers],
    ["Decision makers", markets.industrial.roles, markets["life-sciences"].roles],
    ["What we help evaluate", markets.industrial.benefits, markets["life-sciences"].benefits],
  ];
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]} eyebrow="Industries"
        title={["Two markets.", <span key="s" className="serif">One discipline.</span>]}
        lead="Manufacturing and life sciences differ in equipment, vocabulary and regulation. Evaluating, sourcing and coordinating automation well requires the same rigor in both."
        actions={<Button href="/start-project">Start a Project</Button>} />
      <section className="section" aria-label="Industry portals"><div className="container"><IndustryPortals headingLevel={2} /></div></section>
      <section className="section section--rule" aria-labelledby="cmp">
        <div className="container">
          <SectionHead id="cmp" eyebrow="Side by side" split title="Different worlds, shared method." />
          <div className="network__scroll" tabIndex={0} role="region" aria-label="Industry comparison table">
            <table className="prose" style={{ maxWidth: "none", minWidth: 720 }}>
              <thead><tr><th scope="col" style={{ width: "20%" }}></th><th scope="col"><span className="eyebrow eyebrow--ind">Industrial Robotics</span></th><th scope="col"><span className="eyebrow eyebrow--sci">Life Sciences</span></th></tr></thead>
              <tbody>
                {rows.map(([k, a, b]) => (
                  <tr key={k}><th scope="row" className="mono">{k}</th><td>{a.join(" · ")}</td><td>{b.join(" · ")}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <CtaBand title="Not sure which applies?" text="Many organizations sit across both: a manufacturer of medical devices, or a laboratory scaling toward production. Start with the problem; we will help frame it." primary={{ href: "/start-project", label: "Start a Project" }} />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }])} />
    </>
  );
}
