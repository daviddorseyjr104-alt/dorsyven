import type { Metadata } from "next";
import { PageHero, SectionHead, FeatureGrid, CtaBand, Note } from "@/components/ui/Blocks";
import { Button } from "@/components/ui/Button";
import { IntelligenceNetwork } from "@/components/diagrams/IntelligenceNetwork";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Technology & Intelligence", description: "How Dorsyven uses data, AI assisted analysis and engineering judgment to support better automation decisions, and what we are developing next.", path: "/technology" });

export default function TechnologyPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Technology" }]} eyebrow="Technology & intelligence"
        title={["Data informs.", "AI accelerates.", <span key="s" className="serif">Engineers decide.</span>]}
        lead="Our approach combines structured data, AI assisted analysis and the judgment of qualified people. Here is how, and where each one's limits are."
        actions={<Button href="/start-project">Start a Project</Button>} />
      <section className="section" aria-labelledby="fw">
        <div className="container">
          <SectionHead id="fw" eyebrow="Decision framework" split title="Six stages from data to deployment." intro="Select a stage to see its inputs, where data and AI help, and where human judgment is required." />
          <IntelligenceNetwork />
          <div className="mt-6"><Note label="Clarity">This framework describes how we work. Dorsyven does not currently offer a proprietary software platform.</Note></div>
        </div>
      </section>
      <section className="section theme-light" aria-labelledby="pr">
        <div className="container">
          <SectionHead id="pr" eyebrow="Principles" split title="How we use technology." />
          <FeatureGrid cols={3} items={[
            { label: "01", title: "Assumptions in the open", text: "Every model states its inputs and assumptions so they can be challenged and improved." },
            { label: "02", title: "AI as an assistant", text: "AI tools can summarize, compare and search faster. They do not replace engineering review or accountability." },
            { label: "03", title: "Minimal data", text: "We ask only for the data a decision needs, and never for sensitive data through public forms." },
          ]} />
        </div>
      </section>
      <section className="section section--rule" aria-labelledby="fut">
        <div className="container">
          <SectionHead id="fut" eyebrow="What we aspire to build" split title="Future capabilities: ambitions, not current services."
            intro="Dorsyven aspires to grow into an AI native advanced technology and industrial engineering company. Potential directions include:" />
          <FeatureGrid cols={3} items={[
            { title: "Industrial intelligence software", text: "Tools that help operations find and size automation opportunities from their own data." },
            { title: "AI assisted automation engineering", text: "Faster, better documented concept design and requirement definition." },
            { title: "Robotics systems integration", text: "Delivering automation cells directly, with qualified engineering teams." },
            { title: "Laboratory automation systems", text: "Configured workcells for common laboratory workflows." },
            { title: "Robotics as a Service", text: "Equipment leasing and service models that lower the barrier to adoption." },
            { title: "Autonomous research infrastructure", text: "Long term: facilities where automation and AI support scientific discovery." },
          ]} />
          <p className="small mt-6">None of these capabilities is offered today, and there is no guarantee any will be developed.</p>
        </div>
      </section>
      <CtaBand title="Put the framework to work on your operation." text="Start with one process. We will show you how we would approach it." primary={{ href: "/start-project", label: "Start a Project" }} />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Technology", path: "/technology" }])} />
    </>
  );
}
