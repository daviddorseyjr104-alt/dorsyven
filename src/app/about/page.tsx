import type { Metadata } from "next";
import { PageHero, SectionHead, FeatureGrid, CtaBand, Note } from "@/components/ui/Blocks";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ArmBlueprint } from "@/components/diagrams/Illustrations";
import { site } from "@/config/site";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "About", description: "Dorsyven Industries is an early stage Southern California company helping organizations evaluate and source robotics, laboratory automation and scientific equipment.", path: "/about" });

export default function AboutPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "About" }]} eyebrow="About Dorsyven"
        title={["Engineering", <span key="s" className="serif">human progress.</span>]}
        lead="Dorsyven Industries is an early stage company helping organizations identify, evaluate and source advanced automation across manufacturing and life sciences."
        art={<ArmBlueprint className="frame" />} actions={<Button href="/start-project">Start a Project</Button>} />
      <section className="section" aria-labelledby="now">
        <div className="container split">
          <SectionHead id="now" eyebrow="Where we are today" title="Honest about the starting point." />
          <div className="stack" style={{ ["--stack" as string]: "1.25rem" }}>
            <p className="lead">Dorsyven begins as an asset light advisory and procurement company based in {site.region}.</p>
            <p className="body-2">We are not a robot manufacturer, a laboratory, or an engineering firm. Not yet. We help customers understand the economics of automation, define what they need, find suitable providers, compare proposals and coordinate projects, working with qualified technical partners for engineering, safety and validation work.</p>
            <p className="body-2">Dorsyven Industries was founded by {site.founder}. It is a separate company from AHAS, which focuses on digital AI automation.</p>
          </div>
        </div>
      </section>
      <section className="section theme-light" aria-labelledby="pr">
        <div className="container">
          <SectionHead id="pr" eyebrow="Principles" split title="How we intend to work." />
          <FeatureGrid cols={4} items={[
            { label: "01", title: "Truthful", text: "We describe our capabilities and status accurately and never present illustrations as completed work." },
            { label: "02", title: "Customer first", text: "Recommendations are based on fit for your requirement." },
            { label: "03", title: "Disclosed", text: "Any commercial relationship relevant to your project is disclosed before you rely on our advice." },
            { label: "04", title: "Qualified", text: "Engineering, safety and validation decisions involve appropriately qualified professionals." },
          ]} />
        </div>
      </section>
      <section className="section section--rule" aria-labelledby="vis">
        <div className="container split">
          <SectionHead id="vis" eyebrow="Long term vision" title="Toward industrial and scientific infrastructure." />
          <Reveal className="reveal stack" style={{ ["--stack" as string]: "1.25rem" }}>
            <p className="lead">Our ambition is to grow into an AI native advanced technology and industrial engineering corporation.</p>
            <p className="body-2">Over time that could include industrial intelligence software, robotics systems integration, laboratory automation systems, Robotics as a Service and advanced manufacturing. These are aspirations; we will describe them as capabilities only when they exist.</p>
            <Note label="Status">Early stage company · no completed client projects are shown on this website.</Note>
          </Reveal>
        </div>
      </section>
      <CtaBand title="Work with us from the beginning." text="Customers and partners who join early help shape what Dorsyven becomes." primary={{ href: "/start-project", label: "Start a Project" }} secondary={{ href: "/partners", label: "Explore Partnerships" }} />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    </>
  );
}
