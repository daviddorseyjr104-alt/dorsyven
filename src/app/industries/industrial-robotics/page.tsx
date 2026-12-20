import type { Metadata } from "next";
import { PageHero, SectionHead, FeatureGrid, Numbered, FAQ, CtaBand, Note } from "@/components/ui/Blocks";
import { Button } from "@/components/ui/Button";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { ArmBlueprint } from "@/components/diagrams/Illustrations";
import { ApplicationExplorer } from "@/components/diagrams/ApplicationExplorer";
import { RoiCalculator } from "@/components/roi/RoiCalculator";
import { industrialFaq, markets, solutions } from "@/content/core";
import { IconGauge, IconFactory, IconShield, IconScale, IconCoord, IconOptimize } from "@/components/ui/icons";
import { JsonLd, breadcrumbLd, pageMeta, serviceLd } from "@/lib/seo";

const PATH = "/industries/industrial-robotics";
const DESC = "Industrial automation procurement and robotics sourcing for manufacturers: CNC machine tending, palletizing, inspection and material handling. Assessment, supplier comparison and ROI evaluation in Southern California.";
export const metadata: Metadata = pageMeta({ title: "Industrial Robotics & Manufacturing Automation", description: DESC, path: PATH });

export default function IndustrialPage() {
  const m = markets.industrial;
  const assess = solutions.find((s) => s.slug === "automation-assessment")!;
  const proc = solutions.find((s) => s.slug === "technology-procurement")!;
  return (
    <div className="accent-ind">
      <PageHero
        tone="ind"
        crumbs={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: "Industrial Robotics" }]}
        eyebrow="Industrial Robotics"
        title={["Build a more", "intelligent", <span key="s" className="serif">manufacturing operation.</span>]}
        lead="Independent help evaluating, specifying and sourcing robotics and automation, for manufacturers who want the right system, not just a system."
        actions={<><Button href="/start-project?industry=industrial">Start a Project</Button><Button href="#roi" variant="ghost">Estimate ROI</Button></>}
        scene={<SceneCanvas mode="industrial" fallback={<ArmBlueprint />} label="Illustrative animation of a robotic arm performing a pick and place task between two stations." />}
      />

      <section className="section" aria-labelledby="what">
        <div className="container split">
          <SectionHead id="what" eyebrow="Industrial automation procurement" title="A buyer side partner for automation decisions." />
          <div className="stack" style={{ ["--stack" as string]: "1.25rem" }}>
            <p className="lead">Buying automation is unlike buying most capital equipment. The robot is only part of the system; part presentation, safeguarding, integration and support decide whether it performs.</p>
            <p className="body-2">Dorsyven helps manufacturers work through that complexity: confirming where automation makes economic sense, writing a clear requirement, reaching a wider set of qualified manufacturers and integrators, and comparing proposals on equal terms. Equipment selection and implementation always require appropriate technical assessment by qualified professionals, we coordinate with them rather than replace them.</p>
            <p className="small">Serving {m.customers.slice(0, 6).join(", ").toLowerCase()} and more, starting in Southern California.</p>
          </div>
        </div>
      </section>

      <section className="section theme-light" aria-labelledby="challenges">
        <div className="container">
          <SectionHead id="challenges" eyebrow="Common challenges" split title="The constraints we hear most." intro="Automation is one response among several. An honest assessment considers process, layout and staffing changes too." />
          <FeatureGrid cols={3} items={[
            { icon: <IconFactory className="icon" />, title: "Capacity without headcount", text: "Demand is there, but hiring and retaining operators for repetitive tasks is difficult." },
            { icon: <IconGauge className="icon" />, title: "Idle machine time", text: "Machine tools wait between cycles, across breaks or overnight because loading is manual." },
            { icon: <IconShield className="icon" />, title: "Ergonomics and safety", text: "Heavy, repetitive lifting and awkward handling create injury risk and turnover." },
            { icon: <IconScale className="icon" />, title: "Quality consistency", text: "Manual inspection and handling introduce variation customers notice." },
            { icon: <IconCoord className="icon" />, title: "Too many options", text: "Robots, cobots, AMRs, vision, and quotes that are hard to compare." },
            { icon: <IconOptimize className="icon" />, title: "Uncertain payback", text: "No one has modelled the economics with assumptions the finance team trusts." },
          ]} />
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="apps">
        <div className="container">
          <SectionHead id="apps" eyebrow="Application explorer" split title="Industrial applications we help evaluate." intro="Select an application to see what it involves and what to examine before buying." />
          <ApplicationExplorer markets={["industrial"]} />
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="assess">
        <div className="container">
          <SectionHead id="assess" eyebrow="Automation opportunity assessment" split title="Assess before you buy." intro={assess.summary} />
          <Numbered items={assess.steps.map((s) => ({ title: s.title, text: s.text }))} />
        </div>
      </section>

      <section className="section section--rule blueprint" aria-labelledby="source">
        <div className="container">
          <SectionHead id="source" eyebrow="Technology sourcing & procurement" split title="Specify clearly. Source widely. Compare fairly." intro={proc.summary} />
          <Numbered items={proc.steps.map((s) => ({ title: s.title, text: s.text }))} />
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="fin">
        <div className="container">
          <SectionHead id="fin" eyebrow="Financial evaluation methodology" split title="Economics you can defend in a capital review." intro="Our models make every assumption explicit, separate the sources of value, and show how sensitive the answer is to the inputs that matter." />
          <FeatureGrid cols={4} items={[
            { label: "01", title: "Full installed cost", text: "Equipment, tooling, safeguarding, integration, facility work, training and startup losses." },
            { label: "02", title: "Benefits counted once", text: "Realizable labor savings and contribution from additional sellable output are kept separate, never double counted." },
            { label: "03", title: "Recurring costs", text: "Maintenance, consumables, software, energy and support time every year." },
            { label: "04", title: "Realistic utilization", text: "Benefits adjusted for changeovers, starvation and ramp up; sensitivity tested; discounted cash flow where warranted." },
          ]} />
        </div>
      </section>

      <section id="roi" className="section section--rule section--panel" aria-labelledby="roi-title">
        <div className="container">
          <SectionHead id="roi-title" eyebrow="Interactive tool" split title="Automation ROI calculator." intro="A transparent simple payback model. Change any input and every result updates. It is a screening tool, not a forecast." />
          <RoiCalculator />
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="faq">
        <div className="container split">
          <SectionHead id="faq" eyebrow="FAQ" title="Questions manufacturers ask." />
          <div>
            <FAQ items={industrialFaq} />
            <div className="mt-6"><Note label="Safety">Robot systems require a documented risk assessment and appropriate safeguarding by qualified professionals under applicable standards.</Note></div>
          </div>
        </div>
      </section>

      <CtaBand title="Tell us what is slowing your line down." text="A short project inquiry is enough to start. We will reply with questions or a suggested next step, no obligation." primary={{ href: "/start-project?industry=industrial", label: "Start a Project" }} secondary={{ href: "/solutions/automation-assessment", label: "About the assessment" }} />

      <JsonLd data={serviceLd({ name: "Industrial automation assessment and robotics procurement", description: DESC, path: PATH })} />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }, { name: "Industrial Robotics", path: PATH }])} />
    </div>
  );
}
