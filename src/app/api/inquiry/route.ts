import { NextResponse, type NextRequest } from "next/server";
import { createHash, randomUUID } from "node:crypto";
import { fieldErrors, inquirySchema } from "@/lib/validation/inquiry";
import { deliverLead } from "@/lib/leads";
import { rateLimit } from "@/lib/rate-limit";
import type { StoredInquiry } from "@/lib/leads/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 24_000;
const MIN_FILL_MS = 2500;
const MAX_FILL_MS = 1000 * 60 * 60 * 12;
const CONSENT_TEXT = "I agree that Dorsyven Industries may contact me about this inquiry and store the information I have provided for that purpose, as described in the Privacy Notice.";

const json = (status: number, body: Record<string, unknown>, headers?: Record<string, string>) =>
  NextResponse.json(body, { status, headers: { "cache-control": "no-store", ...headers } });

export async function POST(req: NextRequest) {
  // Same-origin check (defence against cross-site form posts).
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) return json(403, { ok: false, error: "forbidden" });
  if (!req.headers.get("content-type")?.includes("application/json")) return json(415, { ok: false, error: "unsupported_media_type" });

  const ip = (req.headers.get("x-forwarded-for")?.split(",")[0] || req.headers.get("x-real-ip") || "local").trim();
  const rl = rateLimit(`inq:${ip}`);
  if (!rl.ok) return json(429, { ok: false, error: "rate_limited", message: "Too many submissions from this connection. Please try again later." }, { "retry-after": String(rl.retryAfter) });

  const text = await req.text();
  if (text.length > MAX_BYTES) return json(413, { ok: false, error: "too_large", message: "This submission is too long." });
  let body: unknown;
  try { body = JSON.parse(text); } catch { return json(400, { ok: false, error: "bad_json" }); }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);
    if (errors.website) return json(400, { ok: false, error: "rejected", message: "This submission could not be accepted." });
    return json(422, { ok: false, error: "validation", errors });
  }
  const data = parsed.data;
  const age = Date.now() - data.startedAt;
  if (age < MIN_FILL_MS || age > MAX_FILL_MS) {
    return json(400, { ok: false, error: "timing", message: "This form was submitted too quickly or has expired. Please review it and submit again." });
  }

  const { website: _hp, startedAt: _t, consent: _c, ...rest } = data;
  const now = new Date().toISOString();
  const lead = {
    ...rest,
    id: randomUUID(),
    receivedAt: now,
    consent: { given: true, at: now, text: CONSENT_TEXT },
    meta: {
      userAgent: req.headers.get("user-agent")?.slice(0, 200) ?? undefined,
      ipHash: createHash("sha256").update(ip + (process.env.LEADS_WEBHOOK_SECRET ?? "dorsyven")).digest("hex").slice(0, 16),
    },
  } as StoredInquiry;

  const result = await deliverLead(lead);
  if (!result.ok) {
    if (result.reason === "not_configured") {
      return json(503, { ok: false, error: "not_configured", message: "Online submissions are not yet connected on this site, so your inquiry was not sent. Nothing has been stored." });
    }
    return json(502, { ok: false, error: "delivery_failed", message: "We could not record your inquiry due to a system error. Nothing was sent. Please try again shortly." });
  }
  return json(201, { ok: true, reference: lead.id.slice(0, 8).toUpperCase() });
}

export function GET() {
  return json(405, { ok: false, error: "method_not_allowed" }, { allow: "POST" });
}
