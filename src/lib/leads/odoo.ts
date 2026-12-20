import type { LeadAdapter, StoredInquiry } from "./types";
import { escapeHtml, summarizeLead } from "./summary";

/**
 * Odoo CRM adapter — creates a crm.lead.
 *
 * ODOO_API_MODE=jsonrpc (default): classic external API at /jsonrpc
 *   (common.authenticate + object.execute_kw). Supported by current Odoo
 *   versions but announced as deprecated from Odoo 19 onward.
 * ODOO_API_MODE=json2: Odoo 19+ JSON-2 API at /json/2/crm.lead/create with a
 *   bearer API key. Verify the request format against your Odoo version.
 *
 * Credentials are read server-side only. Use a dedicated integration user
 * whose access is limited to creating leads.
 */
export function leadToOdoo(l: StoredInquiry): Record<string, unknown> {
  const { title, lines } = summarizeLead(l);
  return {
    name: title,
    type: "lead",
    contact_name: l.contactName,
    email_from: l.email,
    partner_name: "companyName" in l ? l.companyName : undefined,
    function: "jobTitle" in l ? l.jobTitle : undefined,
    phone: l.kind === "project" && l.phone ? l.phone : undefined,
    description: lines.map(([k, v]) => `<p><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v).replace(/\n/g, "<br>")}</p>`).join(""),
  };
}

export function odooAdapter(cfg: { url: string; db: string; username: string; apiKey: string; mode?: string }): LeadAdapter {
  const base = cfg.url.replace(/\/$/, "");
  const rpc = async (service: string, method: string, args: unknown[]) => {
    const res = await fetch(`${base}/jsonrpc`, {
      method: "POST", headers: { "content-type": "application/json" }, signal: AbortSignal.timeout(10000),
      body: JSON.stringify({ jsonrpc: "2.0", method: "call", id: Date.now(), params: { service, method, args } }),
    });
    if (!res.ok) throw new Error(`odoo http ${res.status}`);
    const j = (await res.json()) as { result?: unknown; error?: { message?: string } };
    if (j.error) throw new Error(`odoo error: ${j.error.message ?? "unknown"}`);
    return j.result;
  };
  return {
    name: "odoo",
    async deliver(lead) {
      const vals = leadToOdoo(lead);
      if (cfg.mode === "json2") {
        const res = await fetch(`${base}/json/2/crm.lead/create`, {
          method: "POST", signal: AbortSignal.timeout(10000),
          headers: { "content-type": "application/json", authorization: `bearer ${cfg.apiKey}`, "x-odoo-database": cfg.db },
          body: JSON.stringify({ vals_list: [vals] }),
        });
        if (!res.ok) throw new Error(`odoo json2 http ${res.status}`);
        return;
      }
      const uid = await rpc("common", "authenticate", [cfg.db, cfg.username, cfg.apiKey, {}]);
      if (!uid) throw new Error("odoo authentication failed");
      await rpc("object", "execute_kw", [cfg.db, uid, cfg.apiKey, "crm.lead", "create", [vals]]);
    },
  };
}
