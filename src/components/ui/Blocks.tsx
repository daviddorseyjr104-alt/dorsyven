import type { ReactNode } from "react";
import Link from "next/link";
import { Plus } from "./icons";
import { Reveal } from "./Reveal";
import { Button } from "./Button";

export function Eyebrow({ children, tone }: { children: ReactNode; tone?: "ind" | "sci" }) {
  return <span className={`eyebrow${tone ? ` eyebrow--${tone}` : ""}`}>{children}</span>;
}

export function SectionHead({ eyebrow, title, intro, split = false, tone, id }: {
  eyebrow?: string; title: ReactNode; intro?: ReactNode; split?: boolean; tone?: "ind" | "sci"; id?: string;
}) {
  return (
    <div className={`section-head${split ? " section-head--split" : ""}`}>
      <div className="stack" style={{ ["--stack" as string]: "1.25rem" }}>
        {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
        <Reveal as="h2" className="reveal h2" id={id}>{title}</Reveal>
      </div>
      {intro && <Reveal as="p" className="reveal" delay={120}>{intro}</Reveal>}
    </div>
  );
}

export type Crumb = { label: string; href?: string };
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="breadcrumbs">
        {items.map((c, i) => (
          <li key={i}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ crumbs, eyebrow, title, lead, actions, art, tone, scene, className = "" }: {
  crumbs?: Crumb[]; eyebrow?: string; title: string | ReactNode[]; lead?: ReactNode; actions?: ReactNode; art?: ReactNode;
  tone?: "ind" | "sci"; scene?: ReactNode; className?: string;
}) {
  return (
    <section className={`page-hero${scene ? " page-hero--scene" : " blueprint aurora"}${tone ? ` accent-${tone}` : ""} ${className}`} aria-labelledby="page-title">
      {scene}
      <div className={`container page-hero__grid${art ? " page-hero__grid--art" : ""}`}>
        <div>
          {crumbs && <Breadcrumbs items={crumbs} />}
          {eyebrow && <div className="mt-6"><Eyebrow tone={tone}>{eyebrow}</Eyebrow></div>}
          {/* Above the fold: rendered visible from the first paint (no JS-gated reveal) for LCP. */}
          <h1 id="page-title" className="h1">
            {Array.isArray(title) ? title.map((l, i) => <span key={i} style={{ display: "block" }}>{l}</span>) : title}
          </h1>
          {lead && <p className="lead">{lead}</p>}
          {actions && <div className="btn-row">{actions}</div>}
        </div>
        {art && <Reveal className="reveal page-hero__art" delay={150}>{art}</Reveal>}
      </div>
    </section>
  );
}

export function FAQ({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="faq">
      {items.map((it) => (
        <details key={it.q}>
          <summary>{it.q}<Plus /></summary>
          <div className="answer">{it.a}</div>
        </details>
      ))}
    </div>
  );
}

export function Note({ label = "Note", children }: { label?: string; children: ReactNode }) {
  return (
    <aside className="note" aria-label={label}>
      <span className="mono">{label}</span>
      <div>{children}</div>
    </aside>
  );
}

export function CtaBand({ title, text, primary, secondary }: {
  title: string; text: string; primary: { href: string; label: string }; secondary?: { href: string; label: string };
}) {
  return (
    <section className="section section--rule blueprint aurora aurora--strong cta-band" aria-label="Next step">
      <div className="container">
        <span className="eyebrow">Next step</span>
        <Reveal as="h2" className="reveal h1 cta-band__title">{title}</Reveal>
        <Reveal className="reveal cta-band__row" delay={120}>
          <p className="lead">{text}</p>
          <div className="btn-row">
            <Button href={primary.href}>{primary.label}</Button>
            {secondary && <Button href={secondary.href} variant="ghost">{secondary.label}</Button>}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FeatureGrid({ items, cols = 3 }: { items: { title: string; text: ReactNode; label?: string; icon?: ReactNode }[]; cols?: 2 | 3 | 4 }) {
  return (
    <div className={`feature-grid feature-grid--${cols}`}>
      {items.map((it, i) => (
        <Reveal key={it.title} className="reveal feature spot" delay={(i % cols) * 80}>
          {it.icon}
          {it.label && <span className="mono">{it.label}</span>}
          <h3 className="h4">{it.title}</h3>
          <p>{it.text}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function Numbered({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <ol className="numbered">
      {items.map((it) => (
        <li key={it.title}><h3>{it.title}</h3><p>{it.text}</p></li>
      ))}
    </ol>
  );
}
