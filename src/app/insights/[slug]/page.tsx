import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBand } from "@/components/ui/Blocks";
import { ArrowLink } from "@/components/ui/Button";
import { articles, getArticle, type Block } from "@/content/insights";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { site } from "@/config/site";

export const dynamicParams = false;
export function generateStaticParams() { return articles.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? { ...pageMeta({ title: a.title, description: a.summary, path: `/insights/${a.slug}` }), openGraph: { type: "article", title: a.title, description: a.summary } } : {};
}

function render(b: Block, i: number) {
  switch (b.t) {
    case "p": return <p key={i}>{b.text}</p>;
    case "h2": return <h2 key={i}>{b.text}</h2>;
    case "h3": return <h3 key={i}>{b.text}</h3>;
    case "ul": return <ul key={i}>{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
    case "ol": return <ol key={i}>{b.items.map((x) => <li key={x}>{x}</li>)}</ol>;
    case "quote": return <blockquote key={i}>{b.text}</blockquote>;
    case "table": return (
      <div key={i} className="network__scroll" tabIndex={0} role="region" aria-label={`Table: ${b.head.join(", ")}`}><table>
        <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => k === 0 ? <th key={k} scope="row">{c}</th> : <td key={k}>{c}</td>)}</tr>)}</tbody>
      </table></div>
    );
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const path = `/insights/${a.slug}`;
  const idx = articles.indexOf(a);
  const next = articles[(idx + 1) % articles.length];
  return (
    <>
      <article>
        <header className="page-hero blueprint">
          <div className="container" style={{ maxWidth: 980 }}>
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: a.category }]} />
            <h1 id="page-title" className="h1 mt-6" style={{ maxWidth: "20ch" }}>{a.title}</h1>
            <p className="lead mt-5">{a.summary}</p>
            <p className="mono mt-6">By {site.legalName} · {a.readMinutes} min read · Introductory guide</p>
          </div>
        </header>
        <div className="section">
          <div className="container prose" style={{ maxWidth: 760 }}>
            {a.body.map(render)}
            {a.sources && (
              <aside className="sources" aria-labelledby="src">
                <h2 id="src" className="mono" style={{ fontSize: "var(--fs-mono)", marginTop: 0 }}>References</h2>
                <ol>{a.sources.map((s) => <li key={s.label}>{s.href ? <a href={s.href} rel="noopener noreferrer" target="_blank">{s.label}</a> : s.label}</li>)}</ol>
              </aside>
            )}
            <p className="small mt-7">This guide is general information, not engineering, legal or financial advice.</p>
          </div>
        </div>
      </article>
      <section className="section section--rule" aria-label="Next article">
        <div className="container"><span className="mono">Next guide</span><p className="h3 mt-4" style={{ maxWidth: "26ch" }}>{next.title}</p><div className="mt-5"><ArrowLink href={`/insights/${next.slug}`}>Read next</ArrowLink></div></div>
      </section>
      <CtaBand title="Want a second opinion on your project?" text="Tell us what you are evaluating. We will help you frame the decision." primary={{ href: "/start-project", label: "Start a Project" }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.summary, author: { "@type": "Organization", name: site.legalName }, publisher: { "@type": "Organization", name: site.legalName }, mainEntityOfPage: `${site.url}${path}` }} />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }, { name: a.title, path }])} />
    </>
  );
}
