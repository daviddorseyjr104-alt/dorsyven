import type { LeadAdapter, StoredInquiry } from "./types";
import { escapeHtml, leadRef, summarizeLead } from "./summary";

/**
 * Email adapter (Resend, https://resend.com/docs/api-reference/emails/send-email).
 *
 * For every inquiry it sends:
 *  1. a notification to the team (LEADS_EMAIL_TO) with every field, reply-to set to the
 *     submitter. Delivery counts as successful only if Resend accepts this email.
 *  2. a confirmation to the submitter (unless LEADS_EMAIL_CONFIRMATION=false). Best effort:
 *     the inquiry is already recorded, so a failure here is logged, not surfaced.
 *
 * The confirmation deliberately repeats nothing the visitor typed except a sanitised first
 * name, so the public form cannot be used to send arbitrary content to third parties.
 * Abuse is further limited by the API route's honeypot, timing check and rate limit.
 * Requires a domain verified in Resend for LEADS_EMAIL_FROM; until then Resend only
 * delivers to the account owner's own address (set LEADS_EMAIL_CONFIRMATION=false).
 */
export type EmailConfig = {
  apiKey: string;
  from: string;            // e.g. "Dorsyven Industries <hello@your-domain.com>"
  to: string[];            // team inbox(es)
  replyTo?: string;        // where replies to the confirmation go (default: first `to`)
  confirmation: boolean;
  siteUrl: string;
  apiUrl?: string;         // override for tests only
};

const KIND_LABEL: Record<StoredInquiry["kind"], string> = { project: "project inquiry", partnership: "partnership inquiry", general: "message" };

/** First name only, letters and simple punctuation, or a neutral greeting. Never a URL or free text. */
export function safeFirstName(name: string): string {
  const first = name.trim().split(/\s+/)[0] ?? "";
  return /^[\p{L}][\p{L}'’.-]{0,29}$/u.test(first) ? first : "there";
}

export function notificationEmail(l: StoredInquiry) {
  const { title, lines } = summarizeLead(l);
  const rows = lines.map(([k, v]) =>
    `<tr><td style="padding:6px 12px 6px 0;color:#56626e;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:6px 0;color:#0b1118">${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`).join("");
  return {
    subject: `New ${KIND_LABEL[l.kind]} · ${leadRef(l)} · ${title}`,
    html: `<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;font-size:14px;line-height:1.5"><h2 style="font-size:18px;margin:0 0 12px">${escapeHtml(title)}</h2><table style="border-collapse:collapse">${rows}</table><p style="color:#56626e;margin-top:16px">Reply to this email to answer the sender directly.</p></div>`,
    text: `${title}\n\n${lines.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nReply to this email to answer the sender directly.`,
  };
}

export function confirmationEmail(l: StoredInquiry, siteUrl: string) {
  const name = safeFirstName(l.contactName);
  const ref = leadRef(l);
  const kind = KIND_LABEL[l.kind];
  const site = siteUrl.replace(/\/$/, "");
  const text = [
    `Hi ${name},`,
    ``,
    `Thank you for contacting Dorsyven Industries. We received your ${kind}.`,
    `Your reference is ${ref}. Please quote it if you write to us about this inquiry.`,
    ``,
    `We read every inquiry and will reply by email.`,
    ``,
    `If you did not send this, you can ignore this email.`,
    ``,
    `Dorsyven Industries`,
    site,
  ].join("\n");
  const html = `<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;font-size:15px;line-height:1.6;color:#0b1118;max-width:520px">
<div style="height:4px;background:linear-gradient(90deg,#ffc35c,#ff8f5e,#a58bff,#5cb8ff);border-radius:2px;margin-bottom:24px"></div>
<p>Hi ${escapeHtml(name)},</p>
<p>Thank you for contacting Dorsyven Industries. We received your ${kind}.</p>
<p style="padding:12px 16px;background:#f4f3ef;border-radius:4px">Your reference: <strong style="font-family:ui-monospace,Menlo,monospace;letter-spacing:0.08em">${ref}</strong></p>
<p>We read every inquiry and will reply by email.</p>
<p style="color:#56626e;font-size:13px">If you did not send this, you can ignore this email.</p>
<p style="margin-top:24px">Dorsyven Industries<br><a href="${escapeHtml(site)}" style="color:#1565c8">${escapeHtml(site.replace(/^https?:\/\//, ""))}</a></p>
</div>`;
  return { subject: `We received your ${kind} (ref ${ref})`, html, text };
}

export function emailAdapter(cfg: EmailConfig): LeadAdapter {
  const endpoint = `${(cfg.apiUrl ?? "https://api.resend.com").replace(/\/$/, "")}/emails`;
  const send = async (body: Record<string, unknown>, idempotencyKey: string) => {
    const res = await fetch(endpoint, {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: { authorization: `Bearer ${cfg.apiKey}`, "content-type": "application/json", "idempotency-key": idempotencyKey },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      let code = "";
      try { code = ((await res.json()) as { name?: string }).name ?? ""; } catch { /* non-JSON error body */ }
      throw new Error(`resend responded ${res.status}${code ? ` (${code})` : ""}`);
    }
  };
  return {
    name: "email",
    async deliver(lead) {
      const n = notificationEmail(lead);
      await send({ from: cfg.from, to: cfg.to, reply_to: lead.email, subject: n.subject, html: n.html, text: n.text, tags: [{ name: "kind", value: lead.kind }, { name: "type", value: "notification" }] }, `${lead.id}-notify`);
      if (!cfg.confirmation) return;
      const c = confirmationEmail(lead, cfg.siteUrl);
      try {
        await send({ from: cfg.from, to: [lead.email], reply_to: cfg.replyTo ?? cfg.to[0], subject: c.subject, html: c.html, text: c.text, tags: [{ name: "kind", value: lead.kind }, { name: "type", value: "confirmation" }] }, `${lead.id}-confirm`);
      } catch (e) {
        console.error(`[leads] confirmation email failed for ${lead.id}:`, (e as Error).message);
      }
    },
  };
}
