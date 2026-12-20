import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/ui/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Terms of Use (Draft)", description: "Terms governing use of the Dorsyven Industries website. Draft pending legal review.", path: "/terms" });

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" label="Terms">
      <p>These terms govern your use of this website operated by Dorsyven Industries. By using the site you agree to them.</p>
      <h2>Informational content</h2>
      <p>Content on this website, including Insights articles, is general information. It is not engineering, safety, legal, financial, regulatory or scientific advice, and should not be relied on as such. Automation and equipment decisions require assessment by appropriately qualified professionals.</p>
      <h2>ROI calculator and other tools</h2>
      <p>The automation ROI calculator performs illustrative arithmetic on the values you enter. Its results are not quotes, forecasts or guarantees of any outcome. You are responsible for validating any figures before relying on them.</p>
      <h2>Illustrations</h2>
      <p>Three dimensional scenes, schematics and other visuals on this site are illustrative. They do not depict Dorsyven facilities, products, equipment or completed projects.</p>
      <h2>Inquiries</h2>
      <p>Submitting an inquiry does not create a client relationship or any obligation on either party. Any engagement will be governed by a separate written agreement. Please do not submit confidential or sensitive information through the website.</p>
      <h2>Third party links</h2>
      <p>Links to third party websites, such as standards bodies, are provided for convenience. We are not responsible for their content.</p>
      <h2>Intellectual property</h2>
      <p>The Dorsyven name, logo, wordmark, website design, original illustrations and text are owned by Dorsyven Industries. You may not reuse them without permission.</p>
      <h2>Acceptable use</h2>
      <p>Do not misuse the site, attempt to interfere with its operation, submit spam or automated submissions, or attempt to access data you are not authorized to access.</p>
      <h2>Disclaimers and limitation of liability</h2>
      <p><em>[To be drafted by counsel.]</em></p>
      <h2>Governing law</h2>
      <p><em>[To be confirmed by counsel.]</em></p>
      <h2>Contact</h2>
      <p>Questions about these terms can be sent through our <Link href="/contact">contact form</Link>.</p>
    </LegalPage>
  );
}
