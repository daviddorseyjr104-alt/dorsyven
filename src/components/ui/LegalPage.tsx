import type { ReactNode } from "react";
import { Breadcrumbs, Note } from "./Blocks";

export function LegalPage({ title, label, children }: { title: string; label: string; children: ReactNode }) {
  return (
    <>
      <header className="page-hero blueprint">
        <div className="container" style={{ maxWidth: 980 }}>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label }]} />
          <h1 id="page-title" className="h1 mt-6">{title}</h1>
          <div className="mt-6"><Note label="Draft">This is a working draft that describes the website as currently built. It has not been reviewed by a lawyer and must be reviewed by qualified counsel before the site is used publicly. It does not claim compliance with any specific law.</Note></div>
        </div>
      </header>
      <div className="section"><div className="container prose" style={{ maxWidth: 760 }}>{children}</div></div>
    </>
  );
}
