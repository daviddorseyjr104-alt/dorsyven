import type { LeadAdapter, StoredInquiry } from "./types";
import { leadRef, summarizeLead } from "./summary";

/**
 * FormSubmit adapter (https://formsubmit.co, free).
 *
 * The server POSTs each validated inquiry to https://formsubmit.co/ajax/{target}, where
 * target is your email address, or the random-string alias FormSubmit sends you after
 * activation (preferred: it keeps the address out of logs and config).
 *
 * Activation: the first submission makes FormSubmit email you an "Activate Form" link.
 * Observed live: before activation FormSubmit still answers success and holds the
 * submission, forwarding it once you activate (its help page: "FormSubmit keeps your
 * submissions until you confirm your form"). Any other answer, including an explicit
 * activation-required error, is treated as a failure, so the visitor is told it was NOT sent.
 *
 * Limits, per FormSubmit's documentation: its auto-reply to the visitor does not work for
 * AJAX submissions, so there is no confirmation email; the visitor gets their reference on
 * screen. FormSubmit keeps submissions for 30 days. The response format is not documented,
 * so only an explicit `success: true` (or "true") counts as delivered.
 */
export type FormSubmitConfig = { target: string; siteUrl: string; apiUrl?: string };

const KIND_LABEL: Record<StoredInquiry["kind"], string> = { project: "project inquiry", partnership: "partnership inquiry", general: "message" };

export function formSubmitPayload(l: StoredInquiry, siteUrl: string): Record<string, string> {
  const { title, lines } = summarizeLead(l);
  const fields: Record<string, string> = {};
  for (const [k, v] of lines) if (k !== "Email") fields[k] = v;
  return {
    // "email" is the field FormSubmit uses for Reply-To (with _replyto).
    email: l.email,
    ...fields,
    _subject: `New ${KIND_LABEL[l.kind]} · ${leadRef(l)} · ${title}`,
    _template: "table",
    _captcha: "false",
    _url: `${siteUrl.replace(/\/$/, "")}/${l.kind === "project" ? "start-project" : l.kind === "partnership" ? "partners" : "contact"}`,
  };
}

export function formSubmitAdapter(cfg: FormSubmitConfig): LeadAdapter {
  const endpoint = `${(cfg.apiUrl ?? "https://formsubmit.co").replace(/\/$/, "")}/ajax/${encodeURIComponent(cfg.target)}`;
  const origin = new URL(cfg.siteUrl).origin;
  return {
    name: "formsubmit",
    async deliver(lead) {
      const res = await fetch(endpoint, {
        method: "POST",
        signal: AbortSignal.timeout(15000),
        headers: { "content-type": "application/json", accept: "application/json", origin, referer: `${origin}/` },
        body: JSON.stringify(formSubmitPayload(lead, cfg.siteUrl)),
      });
      let body: { success?: unknown; message?: unknown } = {};
      try { body = await res.json(); } catch { /* non-JSON */ }
      const ok = res.ok && (body.success === true || body.success === "true");
      if (!ok) {
        const msg = typeof body.message === "string" ? body.message.slice(0, 200) : "";
        if (/activat/i.test(msg)) console.error("[leads] FormSubmit: form not activated yet. Click the 'Activate Form' link FormSubmit emailed to you, then submit again.");
        throw new Error(`formsubmit responded ${res.status}${msg ? `: ${msg}` : ""}`);
      }
    },
  };
}
