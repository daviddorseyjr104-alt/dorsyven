import type { Metadata } from "next";
import { Breadcrumbs, Note } from "@/components/ui/Blocks";
import { ProjectIntake } from "@/components/forms/ProjectIntake";
import { getDeliveryStatus } from "@/lib/leads";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Start a Project", description: "Tell Dorsyven Industries about your automation project: industry, application, challenge, budget and timeline. About five minutes.", path: "/start-project" });
export const dynamic = "force-dynamic";

export default async function StartProjectPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  return (
    <section className="page-hero blueprint" aria-labelledby="page-title" style={{ borderBottom: 0 }}>
      <div className="container split">
        <div className="stack" style={{ ["--stack" as string]: "1.5rem" }}>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Start a Project" }]} />
          <h1 id="page-title" className="h1">Start a <span className="serif">project.</span></h1>
          <p className="lead">Six short steps. A general description is all we need to begin. We will follow up with questions.</p>
          <Note label="Please don't share">Patient information, proprietary biological sequences, confidential protocols, engineering files or other sensitive data. We will arrange an appropriate channel if detailed information is needed later.</Note>
        </div>
        <div className="panel" style={{ padding: "var(--space-6)" }}>
          <ProjectIntake initial={{ industry: one(sp.industry), application: one(sp.application) }} delivery={getDeliveryStatus()} />
        </div>
      </div>
    </section>
  );
}
