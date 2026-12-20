import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/Blocks";
import { Reveal } from "@/components/ui/Reveal";
import { articles } from "@/content/insights";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Insights", description: "Dorsyven Insights: practical guides on automation ROI, buying industrial robots, laboratory automation and comparing supplier proposals.", path: "/insights" });

export default function InsightsPage() {
  const cats = Array.from(new Set(articles.map((a) => a.category)));
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]} eyebrow="Dorsyven Insights"
        title={["Clear thinking on", <span key="s" className="serif">automation decisions.</span>]}
        lead="Introductory guides for operations leaders, engineers and scientists. Practical, sourced where it matters, and free of hype." />
      <section className="section" aria-label="Articles">
        <div className="container">
          <p className="mono" style={{ marginBottom: "var(--space-5)" }}>Topics: {cats.join(" · ")}</p>
          <div className="article-list">
            {articles.map((a, i) => (
              <Reveal key={a.slug} as="article" className="reveal article-row spot" delay={i * 60}>
                <span className="mono">{a.category} · {a.readMinutes} min read</span>
                <div className="stack" style={{ ["--stack" as string]: "0.75rem" }}>
                  <h2><Link href={`/insights/${a.slug}`}>{a.title}</Link></h2>
                  <p>{a.summary}</p>
                </div>
                <span className="mono" aria-hidden>Read →</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }])} />
    </>
  );
}
