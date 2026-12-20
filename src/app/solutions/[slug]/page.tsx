import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero, SectionHead, Numbered, CtaBand, Note } from "@/components/ui/Blocks";
import { Button, ArrowLink } from "@/components/ui/Button";
import { solutions } from "@/content/core";
import { JsonLd, breadcrumbLd, pageMeta, serviceLd } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return solutions.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  return s ? pageMeta({ title: s.name, description: s.description, path: `/solutions/${s.slug}` }) : {};
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  if (!s) notFound();
  const path = `/solutions/${s.slug}`;
  const others = solutions.filter((x) => x.slug !== s.slug);
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: s.name }]}
        eyebrow={`${s.name} · ${s.stages.join(" + ")}`} title={s.headline} lead={s.summary}
        actions={<><Button href="/start-project">Start a Project</Button><Button href="/contact" variant="ghost">Ask a question</Button></>} />

      <section className="section" aria-labelledby="for">
        <div className="container split">
          <SectionHead id="for" eyebrow="Who it is for" title="When this helps most." />
          <ul className="checklist" style={{ fontSize: "1.125rem" }}>{s.for.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
      </section>

      <section className="section section--rule blueprint" aria-labelledby="how">
        <div className="container">
          <SectionHead id="how" eyebrow="How it works" split title="The steps." />
          <Numbered items={s.steps.map((x) => ({ title: x.title, text: x.text }))} />
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="del">
        <div className="container split">
          <SectionHead id="del" eyebrow="Deliverables" title="What you receive." />
          <div className="stack" style={{ ["--stack" as string]: "1.5rem" }}>
            <ul className="checklist" style={{ fontSize: "1.125rem" }}>{s.deliverables.map((f) => <li key={f}>{f}</li>)}</ul>
            <Note label="Scope">Engagements are scoped and priced individually. Where engineering, safety or validation work is required, it is performed by qualified professionals; we will tell you when that is the case.</Note>
          </div>
        </div>
      </section>

      <section className="section section--rule" aria-label="Related solutions">
        <div className="container article-list">
          {others.map((o) => (
            <article key={o.slug} className="article-row spot">
              <span className="mono">Related · {o.stages.join(" + ")}</span>
              <div><h3>{o.name}</h3><p className="mt-3">{o.summary}</p></div>
              <ArrowLink href={`/solutions/${o.slug}`}>Learn more<span className="visually-hidden"> about {o.name}</span></ArrowLink>
            </article>
          ))}
        </div>
      </section>

      <CtaBand title="Ready when you are." text="Share a short description of the project. We will reply with questions or a proposed scope." primary={{ href: "/start-project", label: "Start a Project" }} />
      <JsonLd data={serviceLd({ name: s.name, description: s.description, path })} />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }, { name: s.name, path }])} />
    </>
  );
}
