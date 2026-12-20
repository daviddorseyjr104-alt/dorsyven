import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHead, CtaBand } from "@/components/ui/Blocks";
import { Button, ArrowLink } from "@/components/ui/Button";
import { ProcessSystem } from "@/components/diagrams/ProcessSystem";
import { Reveal } from "@/components/ui/Reveal";
import { solutions } from "@/content/core";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Solutions", description: "Automation assessment, technology procurement and project coordination for manufacturers and laboratories.", path: "/solutions" });

export default function SolutionsPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]} eyebrow="Solutions"
        title={["Discover. Evaluate. Source.", <span key="s" className="serif">Compare. Coordinate. Optimize.</span>]}
        lead="Three services cover the full automation decision. Engage for one, or the complete loop."
        actions={<Button href="/start-project">Start a Project</Button>} />
      <section className="section" aria-label="Services">
        <div className="container article-list">
          {solutions.map((s, i) => (
            <Reveal key={s.slug} as="article" className="reveal article-row spot" delay={i * 80}>
              <div><span className="mono">{String(i + 1).padStart(2, "0")} · {s.stages.join(" + ")}</span></div>
              <div className="stack" style={{ ["--stack" as string]: "0.75rem" }}>
                <h2><Link href={`/solutions/${s.slug}`}>{s.name}</Link></h2>
                <p>{s.summary}</p>
              </div>
              <div><ArrowLink href={`/solutions/${s.slug}`}>Learn more<span className="visually-hidden"> about {s.name}</span></ArrowLink></div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section section--rule" aria-labelledby="loop">
        <div className="container">
          <SectionHead id="loop" eyebrow="The engagement model" split title="One loop, six outputs." />
          <ProcessSystem />
        </div>
      </section>
      <CtaBand title="Start with a conversation." text="Tell us where you are in the decision. We will suggest the smallest useful next step." primary={{ href: "/start-project", label: "Start a Project" }} secondary={{ href: "/contact", label: "General inquiry" }} />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }])} />
    </>
  );
}
