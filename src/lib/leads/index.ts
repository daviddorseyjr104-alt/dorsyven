import "server-only";
import type { LeadAdapter, StoredInquiry } from "./types";
import { fileAdapter } from "./file";
import { webhookAdapter } from "./webhook";
import { odooAdapter } from "./odoo";
import { emailAdapter } from "./email";
import { formSubmitAdapter } from "./formsubmit";

export type DeliveryStatus = { configured: string[]; missing: string[]; devMode: boolean };

/** Resolve adapters from environment. In development the default is "file";
 *  in production nothing is assumed — unconfigured means unavailable. */
export function resolveAdapters(): { adapters: LeadAdapter[]; status: DeliveryStatus } {
  const isProd = process.env.NODE_ENV === "production";
  const requested = (process.env.LEAD_ADAPTERS ?? (isProd ? "" : "file")).split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  const adapters: LeadAdapter[] = [];
  const missing: string[] = [];
  for (const name of requested) {
    if (name === "file") adapters.push(fileAdapter());
    else if (name === "webhook") {
      if (process.env.LEADS_WEBHOOK_URL) adapters.push(webhookAdapter(process.env.LEADS_WEBHOOK_URL, process.env.LEADS_WEBHOOK_SECRET || undefined));
      else missing.push("webhook (LEADS_WEBHOOK_URL)");
    } else if (name === "odoo") {
      const { ODOO_URL, ODOO_DB, ODOO_USERNAME, ODOO_API_KEY, ODOO_API_MODE } = process.env;
      if (ODOO_URL && ODOO_DB && ODOO_API_KEY && (ODOO_USERNAME || ODOO_API_MODE === "json2")) adapters.push(odooAdapter({ url: ODOO_URL, db: ODOO_DB, username: ODOO_USERNAME ?? "", apiKey: ODOO_API_KEY, mode: ODOO_API_MODE }));
      else missing.push("odoo (ODOO_URL, ODOO_DB, ODOO_USERNAME, ODOO_API_KEY)");
    } else if (name === "email") {
      const { RESEND_API_KEY, LEADS_EMAIL_FROM, LEADS_EMAIL_TO, LEADS_EMAIL_REPLY_TO, LEADS_EMAIL_CONFIRMATION, RESEND_API_URL, NEXT_PUBLIC_SITE_URL } = process.env;
      const to = (LEADS_EMAIL_TO ?? "").split(",").map((s) => s.trim()).filter(Boolean);
      if (RESEND_API_KEY && LEADS_EMAIL_FROM && to.length) adapters.push(emailAdapter({
        apiKey: RESEND_API_KEY, from: LEADS_EMAIL_FROM, to, replyTo: LEADS_EMAIL_REPLY_TO || undefined,
        confirmation: LEADS_EMAIL_CONFIRMATION !== "false", siteUrl: NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
        apiUrl: safeTestUrl("RESEND_API_URL", RESEND_API_URL),
      }));
      else missing.push("email (RESEND_API_KEY, LEADS_EMAIL_FROM, LEADS_EMAIL_TO)");
    } else if (name === "formsubmit") {
      const target = process.env.FORMSUBMIT_TO?.trim();
      if (target) adapters.push(formSubmitAdapter({ target, siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000", apiUrl: safeTestUrl("FORMSUBMIT_URL", process.env.FORMSUBMIT_URL) }));
      else missing.push("formsubmit (FORMSUBMIT_TO)");
    } else missing.push(`unknown adapter "${name}"`);
  }
  const configured = adapters.map((a) => a.name);
  return { adapters, status: { configured, missing, devMode: !isProd && configured.length > 0 && configured.every((n) => n === "file") } };
}

/** Delivers to every adapter. Succeeds only if at least one adapter stored it. */
export async function deliverLead(lead: StoredInquiry) {
  const { adapters } = resolveAdapters();
  if (adapters.length === 0) return { ok: false as const, reason: "not_configured" as const, delivered: [] as string[] };
  const results = await Promise.allSettled(adapters.map((a) => a.deliver(lead)));
  const delivered = adapters.filter((_, i) => results[i].status === "fulfilled").map((a) => a.name);
  results.forEach((r, i) => { if (r.status === "rejected") console.error(`[leads] ${adapters[i].name} failed for ${lead.id}:`, (r.reason as Error)?.message); });
  return delivered.length ? { ok: true as const, delivered } : { ok: false as const, reason: "delivery_failed" as const, delivered };
}

/** For server components: tells forms whether delivery is configured. */
export function getDeliveryStatus() {
  const { status } = resolveAdapters();
  return { devMode: status.devMode, configured: status.configured.length > 0 };
}

/** API base-URL overrides are for tests: only https, or plain http to this machine, so data never travels unencrypted. */
function safeTestUrl(name: string, raw?: string): string | undefined {
  if (!raw) return undefined;
  try {
    const u = new URL(raw);
    if (u.protocol === "https:" || (u.protocol === "http:" && ["127.0.0.1", "localhost", "[::1]"].includes(u.hostname))) return raw;
  } catch { /* fall through */ }
  console.warn(`[leads] ignoring ${name}: must be https or a loopback http address`);
  return undefined;
}
