import type { Metadata } from "next";
import { PageHero, SectionHead, FeatureGrid, Numbered, FAQ, CtaBand, Note } from "@/components/ui/Blocks";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { LabBlueprint } from "@/components/diagrams/Illustrations";
import { ApplicationExplorer } from "@/components/diagrams/ApplicationExplorer";
import { LabWorkflow } from "@/components/diagrams/LabWorkflow";
import { labFaq, markets } from "@/content/core";
import { IconFlask, IconInstrument, IconEngineer, IconNodes } from "@/components/ui/icons";
import { JsonLd, breadcrumbLd, pageMeta, serviceLd } from "@/lib/seo";

const PATH = "/industries/life-sciences";
const DESC = "Laboratory automation and scientific equipment procurement for biotech, pharma, CROs and research labs: liquid handling, laboratory robotics, sample preparation and assay automation sourcing.";
export const metadata: Metadata = pageMeta({ title: "Life Sciences & Laboratory Automation", description: DESC, path: PATH });

export default function LifeSciencesPage() {
  const m = markets["life-sciences"];
  return (
    <div className="accent-sci">
      <PageHero
        tone="sci"
        crumbs={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: "Life Sciences" }]}
        eyebrow="Life Sciences"
        title={["Accelerating", "scientific progress", <span key="s" className="serif">through automation.</span>]}
        lead="Help evaluating and sourcing laboratory robotics, liquid handling and scientific equipment, so scientists spend more time on science."
        actions={<><Button href="/start-project?industry=life-sciences">Discuss a Laboratory Project</Button><Button href="#workflow" variant="ghost">See the workflow</Button></>}
        scene={<SceneCanvas mode="lab" fallback={<LabBlueprint />} label="Illustrative animation of an eight channel pipetting head filling a 96 well microplate beneath a rotating molecular model." />}
      />

      <section className="section" aria-labelledby="intro">
        <div className="container split">
          <SectionHead id="intro" eyebrow="Laboratory automation" title="Automation that serves the science." />
          <div className="stack" style={{ ["--stack" as string]: "1.25rem" }}>
            <p className="lead">Laboratory automation can improve throughput and reproducibility, when it is matched to the workflow, the labware and the team that will run it.</p>
            <p className="body-2">Dorsyven helps laboratories and life sciences operations define what they need, identify suitable equipment and integration providers, and compare options on capability and lifecycle cost. We do not perform laboratory work, handle samples or provide clinical services, and we make no claims about scientific or clinical outcomes.</p>
            <p className="small">For {m.customers.slice(0, 5).join(", ").toLowerCase()} and other scientific organizations.</p>
          </div>
        </div>
      </section>

      <section id="workflow" className="section section--rule section--panel" aria-labelledby="wf">
        <div className="container">
          <SectionHead id="wf" eyebrow="Laboratory workflow" split title="Where automation fits in the workflow." intro="Most laboratory processes follow a similar arc. The middle steps are usually the most repetitive, and the most commonly automated." />
          <LabWorkflow />
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="apps">
        <div className="container">
          <SectionHead id="apps" eyebrow="Laboratory robotics applications" split title="Applications we help evaluate." intro="Select an application to see what it involves and the questions worth asking before you buy." />
          <ApplicationExplorer markets={["life-sciences"]} />
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="lh">
        <div className="container split split--even">
          <div>
            <SectionHead id="lh" eyebrow="Liquid handling & sample preparation" title="Precision at the pipette tip." />
            <Reveal className="reveal"><LabBlueprint className="frame" /></Reveal>
          </div>
          <div className="stack" style={{ ["--stack" as string]: "1.25rem" }}>
            <p className="lead">Liquid handling and sample preparation are often the first steps a laboratory automates, and the easiest to underspecify.</p>
            <ul className="checklist">
              <li>Volume range, liquid classes and accuracy expectations for the actual reagents used</li>
              <li>Labware formats (plates, tubes, reservoirs) and compatibility with ANSI SLAS microplate standards</li>
              <li>Channel configuration: single, 8 channel, 96- or 384 channel heads</li>
              <li>Deck capacity, walk away time and integration with readers or incubators</li>
              <li>Tip consumption and consumable costs over the system&apos;s life</li>
              <li>Method development, verification and who will own methods after installation</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section theme-light" aria-labelledby="tp">
        <div className="container">
          <SectionHead id="tp" eyebrow="Experimental throughput considerations" split title="Throughput is a system property." intro="Adding a faster instrument rarely helps if the bottleneck is elsewhere. We look at the whole workflow." />
          <FeatureGrid cols={4} items={[
            { label: "01", title: "Find the constraint", text: "Map hands on time, instrument time and queue time to see where samples actually wait." },
            { label: "02", title: "Batch and schedule", text: "Batch sizes and run schedules can matter as much as instrument speed." },
            { label: "03", title: "Walk away time", text: "Unattended operation depends on deck capacity, consumables and error recovery." },
            { label: "04", title: "Data keeps pace", text: "Sample tracking and data capture must scale with physical throughput." },
          ]} />
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="eq">
        <div className="container">
          <SectionHead id="eq" eyebrow="Scientific equipment sourcing & biomanufacturing" split title="From a single instrument to a scaled process." />
          <FeatureGrid cols={2} items={[
            { icon: <IconInstrument className="icon" />, title: "Scientific equipment sourcing", text: "Define specifications from the assay outward, identify manufacturers and distributors, and compare capability, automation readiness, service and total cost of ownership." },
            { icon: <IconFlask className="icon" />, title: "Biomanufacturing opportunities", text: "Sampling, monitoring, material handling and data capture around bioprocesses, evaluated within your facility's quality system, with qualification and change control planned from the start." },
          ]} />
        </div>
      </section>

      <section className="section section--rule blueprint" aria-labelledby="proc">
        <div className="container">
          <SectionHead id="proc" eyebrow="Scientific procurement process" split title="A clear path from need to installed system." />
          <Numbered items={[
            { title: "Workflow review", text: "Understand the protocol, volumes, labware and constraints at a general level, no confidential data required at this stage." },
            { title: "Requirement brief", text: "Performance, labware, integration, data, environmental, service and, where applicable, regulatory requirements." },
            { title: "Supplier identification", text: "Manufacturers, distributors and integrators with relevant capability and local support." },
            { title: "Demonstration & evaluation", text: "Structured demonstrations against your requirement, with consistent questions for every supplier." },
            { title: "Proposal comparison", text: "Normalized scope, lifecycle cost, lead time, warranty and support." },
            { title: "Coordination", text: "Delivery, installation, qualification activities and training tracked to completion with your team." },
          ]} />
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="pm">
        <div className="container">
          <SectionHead id="pm" eyebrow="Technical partnership model" split title="Specialists where specialism matters." intro="Dorsyven coordinates; qualified specialists and suppliers deliver. Every relevant commercial relationship is disclosed to you." />
          <FeatureGrid cols={3} items={[
            { icon: <IconNodes className="icon" />, title: "Dorsyven", text: "Workflow review, requirements, supplier identification, proposal comparison and project coordination." },
            { icon: <IconEngineer className="icon" />, title: "Qualified specialists", text: "Automation engineers, validation specialists and application scientists engaged where the work requires them." },
            { icon: <IconInstrument className="icon" />, title: "Suppliers & integrators", text: "Design, supply, installation, service and method support under their own contracts with you." },
          ]} />
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="faq">
        <div className="container split">
          <SectionHead id="faq" eyebrow="FAQ" title="Questions laboratories ask." />
          <div>
            <FAQ items={labFaq} />
            <div className="mt-6"><Note label="Data">Please do not submit patient information, proprietary biological sequences, confidential protocols or other sensitive data through this website.</Note></div>
          </div>
        </div>
      </section>

      <CtaBand title="Planning a laboratory automation project?" text="Describe the workflow and the goal in general terms. We will follow up with questions and a suggested next step." primary={{ href: "/start-project?industry=life-sciences", label: "Discuss a Laboratory Project" }} secondary={{ href: "/insights/understanding-laboratory-automation", label: "Read: understanding lab automation" }} />

      <JsonLd data={serviceLd({ name: "Laboratory automation and scientific equipment procurement", description: DESC, path: PATH })} />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }, { name: "Life Sciences", path: PATH }])} />
    </div>
  );
}
