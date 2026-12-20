import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/Blocks";
import { ContactForm } from "@/components/forms/SimpleForms";
import { getDeliveryStatus } from "@/lib/leads";
import { site } from "@/config/site";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Contact", description: "Contact Dorsyven Industries about an automation project, a partnership or a general question.", path: "/contact" });
export const dynamic = "force-dynamic";

export default function ContactPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} eyebrow="Contact" title="Let's talk." lead="Choose the route that fits. Every inquiry is read by a person." />
      <section className="section" aria-label="Contact options">
        <div className="container split">
          <div className="stack" style={{ ["--stack" as string]: "1.5rem" }}>
            <div className="cta-paths" style={{ marginTop: 0, gridTemplateColumns: "1fr" }}>
              <div className="cta-path"><span className="mono">Automation project</span><h2 className="h4">Start a Project</h2><p>The guided intake takes about five minutes.</p><Link className="link-arrow" href="/start-project">Open the project intake →</Link></div>
              <div className="cta-path"><span className="mono">Technology providers</span><h2 className="h4">Partnership inquiry</h2><p>For manufacturers, integrators, instrument companies and engineers.</p><Link className="link-arrow" href="/partners#inquiry">Open the partnership form →</Link></div>
            </div>
            <p className="small">Based in {site.region}. We do not publish a street address or phone number at this stage; please use the forms on this site.</p>
          </div>
          <div className="stack" style={{ ["--stack" as string]: "1.25rem" }}>
            <h2 className="h3">General inquiry</h2>
            <ContactForm delivery={getDeliveryStatus()} />
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
    </>
  );
}
