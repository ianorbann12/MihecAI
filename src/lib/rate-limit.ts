const rateMap = new Map<string, { count: number; resetAt: number }>();
const MAX_ENTRIES = 10_000;

/**
 * In-memory rate limiter. Single-instance only — replace with Redis/Upstash
 * before horizontally scaling.
 */
export function rateLimit(
  key: string,
  { maxRequests = 20, windowMs = 60_000 } = {}
): boolean {
  const now = Date.now();

  if (rateMap.size > MAX_ENTRIES) {
    for (const [k, v] of rateMap) {
      if (now > v.resetAt) rateMap.delete(k);
    }
    if (rateMap.size > MAX_ENTRIES) rateMap.clear();
  }

  const entry = rateMap.get(key);

  if (!entry || now > entry.resetAt) {
    rateMap.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= maxRequests) {
    return false;
  }

  entry.count++;
  return true;
}

export function getRateLimitKey(req: Request): string {
  // Assumes deployment behind a trusted proxy (Vercel, Next.js runtime) that
  // sets x-forwarded-for. Clients can spoof this header when hitting the
  // server directly, so do not rely on it for anything other than rate limits.
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim();
  if (ip) return ip;
  return req.headers.get("x-real-ip")?.trim() ?? "unknown";
}
