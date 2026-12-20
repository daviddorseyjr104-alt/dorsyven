import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { SectionHead, Note } from "@/components/ui/Blocks";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { ScrollWords } from "@/components/ui/ScrollWords";
import { CapabilityBand } from "@/components/sections/CapabilityBand";
import { Button, ArrowLink } from "@/components/ui/Button";
import { ProcessSystem } from "@/components/diagrams/ProcessSystem";
import { ApplicationExplorer } from "@/components/diagrams/ApplicationExplorer";
import { IntelligenceNetwork } from "@/components/diagrams/IntelligenceNetwork";
import { IndustryPortals, PartnerTypes } from "@/components/sections/Shared";
import { PillarIntelligence, PillarPhysical, PillarScience, VisionDiscovery, VisionFactory, VisionLab, VisionMachine, VisionManufacturing } from "@/components/diagrams/Illustrations";
import { pageMeta } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Industrial & Laboratory Automation Advisory and Procurement",
    description: "Dorsyven Industries helps manufacturers and laboratories identify, evaluate and source robotics, laboratory automation and scientific equipment. Based in Southern California.",
    path: "/",
  }),
  title: { absolute: `${site.legalName} | Engineering human progress` },
};

const VISION = [
  { art: <VisionFactory />, title: "Autonomous factories", text: "Production systems that schedule, move and inspect with less manual coordination, while people focus on engineering and judgment." },
  { art: <VisionLab />, title: "Automated laboratories", text: "Workcells that run protocols around the clock, with data captured at every step." },
  { art: <VisionMachine />, title: "Intelligent machinery", text: "Equipment that reports its own condition and adapts to the work in front of it." },
  { art: <VisionDiscovery />, title: "Scientific discovery", text: "Automation and AI that help researchers run more, and better designed, experiments." },
  { art: <VisionManufacturing />, title: "Advanced manufacturing", text: "New processes and materials that make production more flexible and more local." },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      <CapabilityBand />

      {/* 2 — Mission: light "paper" section, scroll-lit statement */}
      <section className="section theme-light mission" aria-labelledby="mission-title">
        <div className="container">
          <div className="mission__head">
            <span className="eyebrow">01 · Mission</span>
            <h2 className="h3" id="mission-title">Intelligence meets <span className="serif">the physical world.</span></h2>
          </div>
          <ScrollWords
            className="mission__statement"
            text="Advances in artificial intelligence, robotics and biotechnology are changing how organizations manufacture, operate and conduct scientific research. Dorsyven exists to help them make sound automation decisions."
            colors={{ intelligence: "violet", robotics: "blue", biotechnology: "teal" }}
          />
          <div className="mission__foot">
            <p className="lead">The opportunity is real, but so is the complexity. We help organizations understand the economics, define what they need, and source it from the right providers through qualified technical partners.</p>
            <div className="btn-row">
              <Button href="/solutions">How we help</Button>
              <Button href="/about" variant="ghost">About Dorsyven</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Three disciplines */}
      <section className="section section--tight aurora" aria-label="Three disciplines">
        <div className="container">
          <div className="pillars">
            {[
              { art: <PillarIntelligence />, k: "Intelligence", t: "Data and AI help reveal where automation creates value, and where it does not." },
              { art: <PillarPhysical />, k: "Physical systems", t: "Robots, machines and instruments turn decisions into repeatable work." },
              { art: <PillarScience />, k: "Science", t: "Laboratory automation helps researchers spend more time on discovery." },
            ].map((p, i) => (
              <Reveal key={p.k} className="reveal pillar spot" delay={i * 100}>
                {p.art}
                <span className="mono">{String(i + 1).padStart(2, "0")} / {p.k}</span>
                <p>{p.t}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3 — Industries */}
      <section className="section section--rule" aria-labelledby="ind-title">
        <div className="container">
          <SectionHead id="ind-title" eyebrow="02 · Industries" split title="Two specialized markets. One engineering discipline."
            intro="Manufacturing and life sciences use different equipment and speak different languages. The discipline of evaluating, sourcing and coordinating automation is the same." />
          <IndustryPortals />
        </div>
      </section>

      {/* 4 — What we do */}
      <section className="section section--rule" aria-labelledby="process-title">
        <div className="container">
          <SectionHead id="process-title" eyebrow="03 · What we do" split title="From first question to measured result."
            intro="Six stages, each with a clear output. Engage for one stage or the whole loop." />
          <ProcessSystem />
        </div>
      </section>

      {/* 5 — Applications */}
      <section className="section section--rule section--panel" aria-labelledby="apps-title">
        <div className="container">
          <SectionHead id="apps-title" eyebrow="04 · Applications" split title="Explore what can be automated."
            intro="Select an application to see what it involves, when it tends to fit, and what we help evaluate. No invented performance claims. Every operation is different." />
          <ApplicationExplorer />
        </div>
      </section>

      {/* 6 — Technology & intelligence */}
      <section className="section section--rule" aria-labelledby="tech-title">
        <div className="container">
          <SectionHead id="tech-title" eyebrow="05 · Technology & intelligence" split title="Better automation decisions, by design."
            intro="Data and AI can make each stage faster and more rigorous. Engineering judgment and qualified specialists remain essential. This diagram illustrates our approach; it is not a software product." />
          <IntelligenceNetwork />
          <div className="mt-6"><ArrowLink href="/technology">Read about our approach to technology</ArrowLink></div>
        </div>
      </section>

      {/* 7 — Partnership ecosystem */}
      <section className="section section--rule blueprint aurora" aria-labelledby="partners-title">
        <div className="container">
          <SectionHead id="partners-title" eyebrow="06 · Partnership ecosystem" split title="Built with the people who build the technology."
            intro="Dorsyven is developing relationships with organizations across the automation landscape. We do not display partner logos until partnerships are established and permission is granted." />
          <PartnerTypes />
          <div className="btn-row mt-7">
            <Button href="/partners#inquiry">Explore Partnerships</Button>
            <Button href="/partners" variant="ghost">How partnerships work</Button>
          </div>
        </div>
      </section>

      {/* 8 — Future vision */}
      <section className="section section--rule vision" aria-labelledby="vision-title">
        <div className="container">
          <SectionHead id="vision-title" eyebrow="07 · Future vision" split title={<>Where this <span className="serif">is going.</span></>}
            intro="Dorsyven aspires to grow from advisory and procurement toward deeper engineering capabilities over time. These are directions we find important, not current services or claims about the future." />
          <div className="vision__rail" role="list" tabIndex={0} aria-label="Future vision concepts">
            {VISION.map((v, i) => (
              <Reveal key={v.title} className="reveal vision-card spot" delay={i * 80} role="listitem">
                <figure>{v.art}<figcaption className="tag-illustrative">Illustrative concept</figcaption></figure>
                <div>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="h4">{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9 — Final conversion */}
      <section className="section cta-final blueprint aurora aurora--strong" aria-labelledby="cta-title">
        <div className="container">
          <span className="eyebrow">08 · Next step</span>
          <RevealLines as="h2" className="display mt-5" id="cta-title" lines={["What could your", "organization", <span key="s" className="serif">automate next?</span>]} />
          <div className="cta-paths">
            <div className="cta-path spot">
              <span className="mono">For manufacturers & laboratories</span>
              <h3 className="h3">Discuss an automation project</h3>
              <p>Tell us about the process, the constraint and the goal. A short inquiry is enough to start.</p>
              <ArrowLink href="/start-project">Start a Project</ArrowLink>
            </div>
            <div className="cta-path spot">
              <span className="mono">For technology providers</span>
              <h3 className="h3">Explore a commercial partnership</h3>
              <p>Manufacturers, integrators, instrument companies and engineers, let&apos;s talk about how we might work together.</p>
              <ArrowLink href="/partners#inquiry">Explore Partnerships</ArrowLink>
            </div>
          </div>
          <div className="mt-6"><Note label="Status">Dorsyven Industries is an early stage company. We describe what we do and are building toward plainly, and we never present illustrations as completed projects.</Note></div>
        </div>
      </section>
    </>
  );
}
