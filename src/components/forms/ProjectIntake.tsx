"use client";
import { useRef, useState } from "react";
import { applications } from "@/content/core";
import { BUDGETS, CONTACT_METHODS, INDUSTRIES, TIMELINES, projectSteps, fieldErrors } from "@/lib/validation/inquiry";
import { describe, DeliveryNotice, ErrorSummary, Field, Honeypot, SubmitResult, useInquirySubmit, type Errors } from "./fields";
import { Arrow } from "@/components/ui/icons";

const STEPS = ["Industry", "Application", "Challenge", "Budget & timeline", "Contact", "Review"] as const;
const LABELS: Record<string, string> = {
  industry: "Industry", application: "Application", applicationOther: "Other application", challenge: "Operational challenge", budget: "Estimated budget",
  timeline: "Project timeline", companyName: "Company name", contactName: "Your name", email: "Business email", jobTitle: "Job title",
  preferredContact: "Preferred contact method", phone: "Phone number", consent: "Consent",
};
const STEP_OF: Record<string, number> = { industry: 0, application: 1, applicationOther: 1, challenge: 2, budget: 3, timeline: 3 };
const stepSchemas = [projectSteps.industry, projectSteps.application, projectSteps.challenge, projectSteps.budget, projectSteps.contact];

type Data = {
  industry: string; application: string; applicationOther: string; challenge: string; budget: string; timeline: string;
  companyName: string; contactName: string; email: string; jobTitle: string; preferredContact: string; phone: string; consent: boolean; website: string;
};

export function ProjectIntake({ initial, delivery }: { initial?: { industry?: string; application?: string }; delivery: { devMode: boolean; configured: boolean } }) {
  const validIndustry = initial?.industry && initial.industry in INDUSTRIES ? initial.industry : "";
  const validApp = initial?.application && applications.some((a) => a.key === initial.application) ? initial.application : "";
  const [d, setD] = useState<Data>({
    industry: validIndustry, application: validApp, applicationOther: "", challenge: "", budget: "", timeline: "",
    companyName: "", contactName: "", email: "", jobTitle: "", preferredContact: "email", phone: "", consent: false, website: "",
  });
  const [step, setStep] = useState(validIndustry && validApp ? 2 : validIndustry ? 1 : 0);
  const [errors, setErrors] = useState<Errors>({});
  const head = useRef<HTMLHeadingElement>(null);
  const { state, submit } = useInquirySubmit();
  const set = <K extends keyof Data>(k: K, v: Data[K]) => { setD((s) => ({ ...s, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };

  const go = (n: number) => { setStep(n); setErrors({}); requestAnimationFrame(() => head.current?.focus()); };
  const next = () => {
    const r = stepSchemas[step].safeParse(d);
    if (!r.success) { setErrors(fieldErrors(r.error)); return; }
    go(step + 1);
  };
  const onSubmit = async () => {
    const r = await submit({ kind: "project", ...d });
    if (r.errors) {
      const first = Object.keys(r.errors)[0];
      setStep(STEP_OF[first] ?? 4); setErrors(r.errors);
      requestAnimationFrame(() => head.current?.focus());
    }
  };
  const marketApps = applications.filter((a) => d.industry === "both" || !d.industry || a.market === d.industry);

  if (state.s === "ok") return <SubmitResult state={state} title="Thank you. Your project inquiry has been received." />;

  return (
    <div>
      <ol className="stepper" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s} data-state={i < step ? "done" : i === step ? "current" : "todo"} aria-current={i === step ? "step" : undefined}>
            <span>{String(i + 1).padStart(2, "0")} {s}</span>
            <span className="visually-hidden">{i < step ? " (completed)" : i === step ? " (current step)" : ""}</span>
          </li>
        ))}
      </ol>

      <form className="form" noValidate onSubmit={(e) => { e.preventDefault(); if (step < 5) next(); else void onSubmit(); }}>
        <Honeypot value={d.website} onChange={(v) => set("website", v)} />
        <p className="mono">Step {step + 1} of 6</p>
        <h2 ref={head} tabIndex={-1} className="h3" style={{ outline: "none" }}>
          {["Which industry is this project in?", "What would you like to automate?", "Describe the current operational challenge", "Estimated budget and timeline", "Your business contact details", "Review and submit"][step]}
        </h2>
        <ErrorSummary errors={errors} labels={LABELS} />

        {step === 0 && (
          <fieldset id="f-industry">
            <legend className="visually-hidden">Industry</legend>
            <div className="choice-grid" role="radiogroup" aria-describedby={errors.industry ? "f-industry-err" : undefined}>
              {Object.entries(INDUSTRIES).map(([k, v]) => (
                <label key={k} className="choice">
                  <input type="radio" name="industry" value={k} checked={d.industry === k} onChange={() => { set("industry", k); set("application", ""); }} />
                  <strong>{v}</strong>
                </label>
              ))}
            </div>
            {errors.industry && <p className="error mt-3" id="f-industry-err">{errors.industry}</p>}
          </fieldset>
        )}

        {step === 1 && (
          <fieldset id="f-application">
            <legend className="visually-hidden">Application</legend>
            <div className="choice-grid">
              {marketApps.map((a) => (
                <label key={a.key} className="choice">
                  <input type="radio" name="application" value={a.key} checked={d.application === a.key} onChange={() => set("application", a.key)} />
                  <strong>{a.name}</strong><span>{a.short}</span>
                </label>
              ))}
              <label className="choice">
                <input type="radio" name="application" value="other" checked={d.application === "other"} onChange={() => set("application", "other")} />
                <strong>Other / not sure</strong><span>Describe it in your own words.</span>
              </label>
            </div>
            {errors.application && <p className="error mt-3">{errors.application}</p>}
            {d.application === "other" && (
              <div className="mt-5">
                <Field id="f-applicationOther" label="Briefly, what do you want to automate?" error={errors.applicationOther}>
                  <input className="input" {...describe("f-applicationOther", undefined, errors.applicationOther)} value={d.applicationOther} onChange={(e) => set("applicationOther", e.target.value)} maxLength={160} />
                </Field>
              </div>
            )}
          </fieldset>
        )}

        {step === 2 && (
          <Field id="f-challenge" label="What is happening today, and what would a good outcome look like?" required error={errors.challenge}
            hint="General description only: volumes, bottlenecks, goals. Please do not include patient data, proprietary sequences, confidential protocols or engineering files.">
            <textarea className="textarea" {...describe("f-challenge", "x", errors.challenge)} value={d.challenge} onChange={(e) => set("challenge", e.target.value)} maxLength={4000} rows={7} />
          </Field>
        )}

        {step === 3 && (
          <div className="form-grid form-grid--2">
            <Field id="f-budget" label="Estimated project budget" required error={errors.budget} hint="A range is fine; it helps us suggest realistic options.">
              <select className="select" {...describe("f-budget", "x", errors.budget)} value={d.budget} onChange={(e) => set("budget", e.target.value)}>
                <option value="">Select a range</option>
                {Object.entries(BUDGETS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </Field>
            <Field id="f-timeline" label="Project timeline" required error={errors.timeline}>
              <select className="select" {...describe("f-timeline", undefined, errors.timeline)} value={d.timeline} onChange={(e) => set("timeline", e.target.value)}>
                <option value="">Select a timeline</option>
                {Object.entries(TIMELINES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </Field>
          </div>
        )}

        {step === 4 && (
          <div className="form-grid form-grid--2">
            <Field id="f-companyName" label="Company name" required error={errors.companyName}>
              <input className="input" autoComplete="organization" {...describe("f-companyName", undefined, errors.companyName)} value={d.companyName} onChange={(e) => set("companyName", e.target.value)} />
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
            <Field id="f-preferredContact" label="Preferred contact method" required error={errors.preferredContact}>
              <select className="select" {...describe("f-preferredContact", undefined, errors.preferredContact)} value={d.preferredContact} onChange={(e) => set("preferredContact", e.target.value)}>
                {Object.entries(CONTACT_METHODS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </Field>
            {d.preferredContact === "phone" && (
              <Field id="f-phone" label="Phone number" required error={errors.phone}>
                <input className="input" type="tel" autoComplete="tel" {...describe("f-phone", undefined, errors.phone)} value={d.phone} onChange={(e) => set("phone", e.target.value)} />
              </Field>
            )}
            <div style={{ gridColumn: "1 / -1" }} id="f-consent">
              <label className="checkbox">
                <input type="checkbox" checked={d.consent} onChange={(e) => set("consent", e.target.checked)} aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? "f-consent-err" : undefined} />
                <span>I agree that Dorsyven Industries may contact me about this inquiry and store the information I have provided for that purpose, as described in the <a href="/privacy" target="_blank" rel="noopener">Privacy Notice</a>. <span className="req" aria-hidden>*</span></span>
              </label>
              {errors.consent && <p className="error mt-3" id="f-consent-err">{errors.consent}</p>}
            </div>
          </div>
        )}

        {step === 5 && (
          <>
            <dl className="review">
              {([
                ["Industry", INDUSTRIES[d.industry as keyof typeof INDUSTRIES], 0],
                ["Application", d.application === "other" ? `Other: ${d.applicationOther || "not specified"}` : applications.find((a) => a.key === d.application)?.name, 1],
                ["Operational challenge", d.challenge, 2],
                ["Budget", BUDGETS[d.budget as keyof typeof BUDGETS], 3],
                ["Timeline", TIMELINES[d.timeline as keyof typeof TIMELINES], 3],
                ["Company", d.companyName, 4], ["Name", d.contactName, 4], ["Email", d.email, 4], ["Job title", d.jobTitle, 4],
                ["Preferred contact", CONTACT_METHODS[d.preferredContact as keyof typeof CONTACT_METHODS] + (d.preferredContact === "phone" ? `, ${d.phone}` : ""), 4],
              ] as [string, string | undefined, number][]).map(([k, v, s]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v || "Not provided"} <button type="button" className="scene-toggle" style={{ marginLeft: 8 }} onClick={() => go(s)} aria-label={`Edit ${k}`}>Edit</button></dd>
                </div>
              ))}
            </dl>
            <DeliveryNotice {...delivery} />
            <SubmitResult state={state} title="" />
          </>
        )}

        <div className="form-nav">
          {step > 0 ? <button type="button" className="btn btn--ghost" onClick={() => go(step - 1)}>Back</button> : <span />}
          <button type="submit" className="btn btn--primary" disabled={state.s === "sending"} aria-disabled={state.s === "sending"}>
            {step < 5 ? "Continue" : state.s === "sending" ? "Submitting…" : "Submit inquiry"} <Arrow />
          </button>
        </div>
      </form>
    </div>
  );
}
