/**
 * In-memory sliding-window rate limiter. Effective per server instance only;
 * for multi-instance / serverless deployments replace with a shared store
 * (e.g. Redis) — see docs/PRODUCTION-READINESS.md.
 */
const hits = new Map<string, number[]>();

export function rateLimit(key: string, max = Number(process.env.RATE_LIMIT_MAX || 5), windowMs = Number(process.env.RATE_LIMIT_WINDOW_SECONDS || 600) * 1000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) { hits.set(key, recent); return { ok: false, retryAfter: Math.ceil((windowMs - (now - recent[0])) / 1000) }; }
  recent.push(now); hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  return { ok: true, retryAfter: 0 };
}
