import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/ui/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Privacy Notice (Draft)", description: "How Dorsyven Industries handles information submitted through this website. Draft pending legal review.", path: "/privacy" });

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Notice" label="Privacy">
      <p>This notice explains what information Dorsyven Industries (&ldquo;Dorsyven&rdquo;, &ldquo;we&rdquo;) collects through this website and how it is used.</p>
      <h2>Information you submit</h2>
      <p>We collect only what you enter in our forms:</p>
      <ul>
        <li><strong>Project inquiry:</strong> company name, your name, business email, job title, industry, application, a description of the operational challenge, estimated budget range, timeline, preferred contact method, and a phone number only if you choose to be called.</li>
        <li><strong>Partnership inquiry:</strong> organization type and name, optional website, your name, business email, job title and a description of the proposed collaboration.</li>
        <li><strong>General inquiry:</strong> your name, email, optional company name and your message.</li>
        <li><strong>Consent record:</strong> confirmation that you agreed to be contacted, with a timestamp.</li>
      </ul>
      <p>Please do not submit patient information, proprietary biological sequences, confidential protocols, engineering files or other sensitive information through the website.</p>
      <h2>Technical information</h2>
      <p>When you submit a form we record your browser&apos;s user-agent string and a one way hashed (not reversible) form of your IP address to help prevent spam and abuse. Your IP address is also used temporarily in server memory to limit repeated submissions. Our hosting provider may keep standard server logs.</p>
      <p>This website does not currently use analytics, advertising trackers or marketing cookies. Fonts are served from this website rather than from third parties.</p>
      <h2>How we use information</h2>
      <ul><li>To respond to your inquiry and discuss a potential engagement or partnership.</li><li>To keep a record of inquiries and the consent given.</li><li>To protect the website against spam and abuse.</li></ul>
      <p>We do not sell personal information. We do not share inquiry details with equipment suppliers or partners without first telling you and, where appropriate, obtaining your agreement.</p>
      <h2>Where information is stored</h2>
      <p>Depending on how the site is configured, inquiries are stored in one or more of: a protected file on our server, a customer relationship management (CRM) system such as Odoo, an email delivery service such as FormSubmit (which keeps submissions for 30 days) or Resend, or another system receiving a secure notification. <em>[To be completed: name the actual providers and their locations before launch.]</em></p>
      <h2>Retention</h2>
      <p><em>[To be completed: define retention periods for inquiries that do and do not become engagements.]</em></p>
      <h2>Your choices and rights</h2>
      <p>You may ask us to access, correct or delete the information you submitted, or to stop contacting you, by using the <Link href="/contact">contact form</Link>. Depending on where you live, including California, you may have additional rights under applicable privacy laws. <em>[Counsel to confirm which laws apply and update this section.]</em></p>
      <h2>Children</h2>
      <p>This website is intended for business users and is not directed to children.</p>
      <h2>Changes</h2>
      <p>We will update this notice when the website&apos;s functionality or our practices change.</p>
    </LegalPage>
  );
}
