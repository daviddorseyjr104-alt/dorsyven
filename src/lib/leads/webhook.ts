import { createHmac } from "node:crypto";
import type { LeadAdapter } from "./types";

/** POSTs the inquiry as JSON. If LEADS_WEBHOOK_SECRET is set the body is
 *  signed: X-Dorsyven-Signature: sha256=<hex HMAC of raw body>. */
export function webhookAdapter(url: string, secret?: string): LeadAdapter {
  return {
    name: "webhook",
    async deliver(lead) {
      const body = JSON.stringify({ type: "dorsyven.inquiry", data: lead });
      const headers: Record<string, string> = { "content-type": "application/json", "user-agent": "dorsyven-web/1.0" };
      if (secret) headers["x-dorsyven-signature"] = "sha256=" + createHmac("sha256", secret).update(body).digest("hex");
      const res = await fetch(url, { method: "POST", headers, body, signal: AbortSignal.timeout(8000) });
      if (!res.ok) throw new Error(`webhook responded ${res.status}`);
    },
  };
}
