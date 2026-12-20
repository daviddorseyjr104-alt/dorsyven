import { ArrowLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PortalIndustrialArt, PortalLabArt } from "@/components/diagrams/Illustrations";
import { IconArm, IconEngineer, IconFactory, IconInstrument, IconIntegrator, IconFlask, IconTruck, IconChip } from "@/components/ui/icons";

/** headingLevel: 3 under a section heading (home), 2 when the portals sit directly under the page h1. */
export function IndustryPortals({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="portals">
      <Reveal as="article" className="reveal portal spot portal--ind accent-ind">
        <div className="portal__art"><PortalIndustrialArt /></div>
        <div className="portal__top"><span className="mono">Market 01</span><span className="tag-illustrative">Illustrative</span></div>
        <div className="portal__body">
          <span className="eyebrow eyebrow--ind">Industrial Robotics</span>
          <H className="h2" style={{ fontSize: "clamp(2rem, 1.4rem + 2vw, 3.25rem)" }}>Build a more intelligent manufacturing operation.</H>
          <p className="body-2 measure">For manufacturers evaluating machine tending, palletizing, packaging, material handling, vision and inspection.</p>
          <ul><li>CNC tending</li><li>Palletizing</li><li>Inspection</li><li>Material handling</li></ul>
          <ArrowLink href="/industries/industrial-robotics">Explore industrial robotics</ArrowLink>
        </div>
      </Reveal>
      <Reveal as="article" className="reveal portal spot portal--sci accent-sci" delay={120}>
        <div className="portal__art"><PortalLabArt /></div>
        <div className="portal__top"><span className="mono">Market 02</span><span className="tag-illustrative">Illustrative</span></div>
        <div className="portal__body">
          <span className="eyebrow eyebrow--sci">Life Sciences</span>
          <H className="h2" style={{ fontSize: "clamp(2rem, 1.4rem + 2vw, 3.25rem)" }}>Accelerating scientific progress through automation.</H>
          <p className="body-2 measure">For laboratories evaluating laboratory robotics, liquid handling, sample preparation and scientific equipment.</p>
          <ul><li>Liquid handling</li><li>Lab robotics</li><li>Assay automation</li><li>Equipment sourcing</li></ul>
          <ArrowLink href="/industries/life-sciences">Explore life sciences</ArrowLink>
        </div>
      </Reveal>
    </div>
  );
}

export const PARTNER_TYPE_CARDS = [
  { icon: <IconArm />, title: "Robotics manufacturers", text: "Industrial and collaborative robot makers whose platforms may suit specific customer applications." },
  { icon: <IconIntegrator />, title: "Systems integrators", text: "Integrators who design, build, safeguard and commission automation cells." },
  { icon: <IconFlask />, title: "Laboratory automation companies", text: "Providers of liquid handling, lab robotics, scheduling and workcell integration." },
  { icon: <IconInstrument />, title: "Scientific equipment suppliers", text: "Instrument manufacturers and distributors serving research and production laboratories." },
  { icon: <IconEngineer />, title: "Independent engineers", text: "Qualified engineers who can provide feasibility reviews, safety assessments and specialist advice." },
  { icon: <IconChip />, title: "Technology providers", text: "Vision, sensing, software and data providers that enable better automation decisions." },
];
export const EXTRA_PARTNER_CARDS = [
  { icon: <IconTruck />, title: "Equipment distributors", text: "Regional distributors offering sales, service and parts coverage." },
  { icon: <IconFactory />, title: "Automation builders", text: "Machine builders and fabricators delivering custom equipment." },
];

export function PartnerTypes({ items = PARTNER_TYPE_CARDS }: { items?: typeof PARTNER_TYPE_CARDS }) {
  return (
    <div className="partner-types">
      {items.map((c, i) => (
        <Reveal key={c.title} className="reveal partner-type spot" delay={(i % 3) * 80}>
          {c.icon}
          <h3 className="h4" style={{ alignSelf: "center" }}>{c.title}</h3>
          <p>{c.text}</p>
        </Reveal>
      ))}
    </div>
  );
}
