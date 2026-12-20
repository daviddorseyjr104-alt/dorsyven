import type { Metadata } from "next";
import { PageHero, SectionHead, Numbered, Note } from "@/components/ui/Blocks";
import { Button } from "@/components/ui/Button";
import { PartnerTypes, PARTNER_TYPE_CARDS, EXTRA_PARTNER_CARDS } from "@/components/sections/Shared";
import { PartnershipForm } from "@/components/forms/SimpleForms";
import { getDeliveryStatus } from "@/lib/leads";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Partnerships", description: "Partner with Dorsyven Industries: robotics manufacturers, integrators, scientific instrument and laboratory automation companies, engineers and distributors.", path: "/partners" });
export const dynamic = "force-dynamic";

export default function PartnersPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Partners" }]} eyebrow="Partnership portal"
        title={["Build the ecosystem", <span key="s" className="serif">with us.</span>]}
        lead="Dorsyven is developing relationships with the manufacturers, integrators, instrument companies and specialists who make automation work."
        actions={<Button href="#inquiry">Submit a partnership inquiry</Button>} />
      <section className="section" aria-labelledby="who">
        <div className="container">
          <SectionHead id="who" eyebrow="Who we want to work with" split title="Organizations across the automation landscape." />
          <PartnerTypes items={[...PARTNER_TYPE_CARDS.slice(0, 5), EXTRA_PARTNER_CARDS[0]]} />
        </div>
      </section>
      <section className="section section--rule blueprint" aria-labelledby="how">
        <div className="container">
          <SectionHead id="how" eyebrow="Potential collaboration" split title="How a partnership could work."
            intro="Every relationship is individually agreed. We describe here what we are open to, not arrangements that already exist." />
          <Numbered items={[
            { title: "Technology sourcing", text: "When a customer requirement fits your capability, we may invite you to respond to a structured request for proposal." },
            { title: "Qualified opportunity development", text: "We aim to bring well defined requirements to suppliers, with clear scope and decision criteria." },
            { title: "Technical collaboration", text: "Engineers and specialists may be engaged for feasibility reviews, safety assessments or validation support." },
            { title: "Commercial terms", text: "Any compensation arrangements are agreed in writing and disclosed to the customers they affect." },
          ]} />
          <div className="mt-6"><Note label="Transparency">We do not promise customer leads, revenue or exclusivity, and we do not display partner names or logos without an established relationship and written permission.</Note></div>
        </div>
      </section>
      <section id="inquiry" className="section section--rule" aria-labelledby="form-title">
        <div className="container split">
          <div className="stack" style={{ ["--stack" as string]: "1.25rem" }}>
            <span className="eyebrow">Partnership inquiry</span>
            <h2 id="form-title" className="h2">Introduce your organization.</h2>
            <p className="lead">Tell us what you offer, where you operate and the customers you serve. We read every inquiry.</p>
          </div>
          <PartnershipForm delivery={getDeliveryStatus()} />
        </div>
      </section>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Partners", path: "/partners" }])} />
    </>
  );
}
