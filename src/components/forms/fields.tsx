"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type Errors = Record<string, string | undefined>;

export function Field({ id, label, hint, error, required, children }: { id: string; label: string; hint?: string; error?: string; required?: boolean; children: ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}{required && <span className="req" aria-hidden> *</span>}</label>
      {children}
      {hint && <span className="hint" id={`${id}-hint`}>{hint}</span>}
      {error && <span className="error" id={`${id}-err`}>{error}</span>}
    </div>
  );
}

/** aria props wiring an input to its hint + error. */
export const describe = (id: string, hint?: string, error?: string) => ({
  id,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": [hint ? `${id}-hint` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined,
});

export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="hp" aria-hidden>
      <label htmlFor="hp-website">Leave this field empty</label>
      <input id="hp-website" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function ErrorSummary({ errors, labels }: { errors: Errors; labels: Record<string, string> }) {
  const ref = useRef<HTMLDivElement>(null);
  const list = Object.entries(errors).filter(([, v]) => v);
  useEffect(() => { if (list.length) ref.current?.focus(); }, [list.length]);
  if (!list.length) return null;
  return (
    <div ref={ref} tabIndex={-1} role="alert" className="form-status form-status--err">
      <h3 className="h4">Please check {list.length === 1 ? "one field" : `${list.length} fields`}</h3>
      <ul className="checklist mt-3">
        {list.map(([k, v]) => <li key={k}><a href={`#f-${k}`}>{labels[k] ?? k}</a>: {v}</li>)}
      </ul>
    </div>
  );
}

export type SubmitState =
  | { s: "idle" } | { s: "sending" }
  | { s: "ok"; reference: string }
  | { s: "error"; message: string };

/** Posts JSON to /api/inquiry. Success is shown ONLY on a 201 response. */
export function useInquirySubmit() {
  const [state, setState] = useState<SubmitState>({ s: "idle" });
  const [serverErrors, setServerErrors] = useState<Errors>({});
  const startedAt = useRef<number>(0);
  useEffect(() => { startedAt.current = Date.now(); }, []);
  async function submit(payload: Record<string, unknown>): Promise<{ ok: boolean; errors?: Errors }> {
    setState({ s: "sending" }); setServerErrors({});
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...payload, startedAt: startedAt.current }) });
      const j = await res.json().catch(() => ({}));
      if (res.status === 201 && j.ok) { setState({ s: "ok", reference: j.reference }); return { ok: true }; }
      if (res.status === 422 && j.errors) { setServerErrors(j.errors); setState({ s: "idle" }); return { ok: false, errors: j.errors }; }
      setState({ s: "error", message: j.message ?? "Something went wrong and your inquiry was not sent. Please try again." });
    } catch {
      setState({ s: "error", message: "We couldn't reach the server, so your inquiry was not sent. Check your connection and try again." });
    }
    return { ok: false };
  }
  return { state, submit, serverErrors, setState };
}

export function SubmitResult({ state, title }: { state: SubmitState; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state.s === "ok" || state.s === "error") ref.current?.focus(); }, [state.s]);
  if (state.s === "ok") return (
    <div ref={ref} tabIndex={-1} role="status" className="form-status form-status--ok">
      <h3 className="h3">{title}</h3>
      <p>Your inquiry was recorded under reference <strong className="mono" style={{ color: "var(--white)" }}>{state.reference}</strong>. We review every inquiry personally and will reply using the contact details you provided.</p>
    </div>
  );
  if (state.s === "error") return (
    <div ref={ref} tabIndex={-1} role="alert" className="form-status form-status--err">
      <h3 className="h4">Not sent</h3>
      <p>{state.message}</p>
    </div>
  );
  return null;
}

export function DeliveryNotice({ devMode, configured }: { devMode: boolean; configured: boolean }) {
  if (configured && !devMode) return null;
  return (
    <aside className="note" aria-label="Submission status">
      <span className="mono">{devMode ? "Dev mode" : "Notice"}</span>
      <span>{devMode
        ? "Development mode: submissions are validated and saved to a local file on this machine only. No CRM or email integration is connected."
        : "Online submissions are not connected yet. The form will tell you if your inquiry could not be sent."}</span>
    </aside>
  );
}
