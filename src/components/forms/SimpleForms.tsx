"use client";
import { useState } from "react";
import { PARTNER_TYPES, partnershipSchema, generalSchema, fieldErrors } from "@/lib/validation/inquiry";
import { describe, DeliveryNotice, ErrorSummary, Field, Honeypot, SubmitResult, useInquirySubmit, type Errors } from "./fields";
import { Arrow } from "@/components/ui/icons";

type Delivery = { devMode: boolean; configured: boolean };

function Consent({ checked, onChange, error }: { checked: boolean; onChange: (v: boolean) => void; error?: string }) {
  return (
    <div id="f-consent">
      <label className="checkbox">
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} aria-invalid={error ? true : undefined} aria-describedby={error ? "f-consent-err" : undefined} />
        <span>I agree that Dorsyven Industries may contact me about this inquiry and store the information I have provided for that purpose, as described in the <a href="/privacy" target="_blank" rel="noopener">Privacy Notice</a>. <span className="req" aria-hidden>*</span></span>
      </label>
      {error && <p className="error mt-3" id="f-consent-err">{error}</p>}
    </div>
  );
}

export function PartnershipForm({ delivery }: { delivery: Delivery }) {
  const [d, setD] = useState({ partnerType: "", companyName: "", companyUrl: "", contactName: "", email: "", jobTitle: "", focus: "", consent: false, website: "" });
  const [errors, setErrors] = useState<Errors>({});
  const { state, submit } = useInquirySubmit();
  const set = (k: keyof typeof d, v: string | boolean) => { setD((s) => ({ ...s, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };
  const labels = { partnerType: "Organization type", companyName: "Organization name", companyUrl: "Website", contactName: "Your name", email: "Business email", jobTitle: "Job title", focus: "Collaboration focus", consent: "Consent" };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = partnershipSchema.safeParse({ kind: "partnership", ...d, startedAt: 1 });
    if (!r.success) { const fe = fieldErrors(r.error); delete fe.startedAt; if (Object.keys(fe).length) { setErrors(fe); return; } }
    const res = await submit({ kind: "partnership", ...d });
    if (res.errors) setErrors(res.errors);
  };
  if (state.s === "ok") return <SubmitResult state={state} title="Thank you. Your partnership inquiry has been received." />;
  return (
    <form className="form" noValidate onSubmit={onSubmit}>
      <Honeypot value={d.website} onChange={(v) => set("website", v)} />
      <ErrorSummary errors={errors} labels={labels} />
      <div className="form-grid form-grid--2">
        <Field id="f-partnerType" label="Organization type" required error={errors.partnerType}>
          <select className="select" {...describe("f-partnerType", undefined, errors.partnerType)} value={d.partnerType} onChange={(e) => set("partnerType", e.target.value)}>
            <option value="">Select a type</option>
            {Object.entries(PARTNER_TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </Field>
        <Field id="f-companyName" label="Organization name" required error={errors.companyName}>
          <input className="input" autoComplete="organization" {...describe("f-companyName", undefined, errors.companyName)} value={d.companyName} onChange={(e) => set("companyName", e.target.value)} />
        </Field>
        <Field id="f-companyUrl" label="Website" error={errors.companyUrl} hint="Optional">
          <input className="input" type="url" inputMode="url" placeholder="https://" {...describe("f-companyUrl", "x", errors.companyUrl)} value={d.companyUrl} onChange={(e) => set("companyUrl", e.target.value)} />
        </Field>
        <Field id="f-contactName" label="Your name" required error={errors.contactName}>
          <input className="input" autoComplete="name" {...describe("f-contactName", undefined, errors.contactName)} value={d.contactName} onChange={(e) => set("contactName", e.target.value)} />
        </Field>
        <Field id="f-email" label="Business email" required error={errors.email}>
          <input className="input" type="email" autoComplete="email" {...describe("f-email", undefined, errors.email)} value={d.email} onChange={(e) => set("email", e.target.value)} />
        </Field>
        <Field id="f-jobTitle" label="Job title" required error={errors.jobTitle}>
          <input className="input" autoComplete="organization-title" {...describe("f-jobTitle", undefined, errors.jobTitle)} value={d.jobTitle} onChange={(e) => set("jobTitle", e.target.value)} />
        </Field>
      </div>
      <Field id="f-focus" label="What kind of collaboration do you have in mind?" required error={errors.focus} hint="Products or services, regions served, and the customer types you support. Please don't include confidential pricing or technical documents.">
        <textarea className="textarea" rows={6} maxLength={3000} {...describe("f-focus", "x", errors.focus)} value={d.focus} onChange={(e) => set("focus", e.target.value)} />
      </Field>
      <Consent checked={d.consent} onChange={(v) => set("consent", v)} error={errors.consent} />
      <DeliveryNotice {...delivery} />
      <SubmitResult state={state} title="" />
      <div className="form-nav"><span /><button type="submit" className="btn btn--primary" disabled={state.s === "sending"}>{state.s === "sending" ? "Submitting…" : "Submit partnership inquiry"} <Arrow /></button></div>
    </form>
  );
}

export function ContactForm({ delivery }: { delivery: Delivery }) {
  const [d, setD] = useState({ contactName: "", email: "", companyName: "", message: "", consent: false, website: "" });
  const [errors, setErrors] = useState<Errors>({});
  const { state, submit } = useInquirySubmit();
  const set = (k: keyof typeof d, v: string | boolean) => { setD((s) => ({ ...s, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = generalSchema.safeParse({ kind: "general", ...d, startedAt: 1 });
    if (!r.success) { const fe = fieldErrors(r.error); delete fe.startedAt; if (Object.keys(fe).length) { setErrors(fe); return; } }
    const res = await submit({ kind: "general", ...d });
    if (res.errors) setErrors(res.errors);
  };
  if (state.s === "ok") return <SubmitResult state={state} title="Thank you. Your message has been received." />;
  return (
    <form className="form" noValidate onSubmit={onSubmit}>
      <Honeypot value={d.website} onChange={(v) => set("website", v)} />
      <ErrorSummary errors={errors} labels={{ contactName: "Your name", email: "Email", companyName: "Company", message: "Message", consent: "Consent" }} />
      <div className="form-grid form-grid--2">
        <Field id="f-contactName" label="Your name" required error={errors.contactName}>
          <input className="input" autoComplete="name" {...describe("f-contactName", undefined, errors.contactName)} value={d.contactName} onChange={(e) => set("contactName", e.target.value)} />
        </Field>
        <Field id="f-email" label="Email" required error={errors.email}>
          <input className="input" type="email" autoComplete="email" {...describe("f-email", undefined, errors.email)} value={d.email} onChange={(e) => set("email", e.target.value)} />
        </Field>
        <Field id="f-companyName" label="Company" hint="Optional" error={errors.companyName}>
          <input className="input" autoComplete="organization" {...describe("f-companyName", "x", errors.companyName)} value={d.companyName} onChange={(e) => set("companyName", e.target.value)} />
        </Field>
      </div>
      <Field id="f-message" label="Message" required error={errors.message}>
        <textarea className="textarea" rows={6} maxLength={3000} {...describe("f-message", undefined, errors.message)} value={d.message} onChange={(e) => set("message", e.target.value)} />
      </Field>
      <Consent checked={d.consent} onChange={(v) => set("consent", v)} error={errors.consent} />
      <DeliveryNotice {...delivery} />
      <SubmitResult state={state} title="" />
      <div className="form-nav"><span /><button type="submit" className="btn btn--primary" disabled={state.s === "sending"}>{state.s === "sending" ? "Sending…" : "Send message"} <Arrow /></button></div>
    </form>
  );
}
