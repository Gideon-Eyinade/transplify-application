/**
 * In-memory sliding-window rate limiter for Nuxt server routes.
 * Resets on server restart — sufficient for single-server SPA deployments.
 * For multi-server/Redis use cases, replace the store with an external cache.
 */

interface WindowEntry {
  timestamps: number[];
}

const store = new Map<string, WindowEntry>();

// Prune entries older than 1 hour every 5 minutes to prevent memory leaks
setInterval(() => {
  const cutoff = Date.now() - 60 * 60 * 1000;
  for (const [key, entry] of store.entries()) {
    entry.timestamps = entry.timestamps.filter((t) => t > cutoff);
    if (entry.timestamps.length === 0) store.delete(key);
  }
}, 5 * 60 * 1000);

/**
 * Check whether a request is within the allowed rate.
 * Returns { allowed: true } or { allowed: false, retryAfterMs: number }.
 *
 * @param key        Unique bucket key, e.g. `auth:login:${ip}`
 * @param limit      Max requests allowed in the window
 * @param windowMs   Window size in milliseconds
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): { allowed: true } | { allowed: false; retryAfterMs: number } {
  const now = Date.now();
  const windowStart = now - windowMs;

  let entry = store.get(key);
  if (!entry) {
    entry = { timestamps: [] };
    store.set(key, entry);
  }

  // Slide the window — discard timestamps outside it
  entry.timestamps = entry.timestamps.filter((t) => t > windowStart);

  if (entry.timestamps.length >= limit) {
    const oldestInWindow = entry.timestamps[0];
    const retryAfterMs = oldestInWindow + windowMs - now;
    return { allowed: false, retryAfterMs: Math.max(0, retryAfterMs) };
  }

  entry.timestamps.push(now);
  return { allowed: true };
}

/**
 * Convenience wrapper that throws a 429 error when the limit is exceeded.
 * Call this at the top of any event handler you want to protect.
 *
 * @param event      H3 event (from defineEventHandler)
 * @param bucket     Short label for the action, e.g. "auth:login"
 * @param limit      Max requests per window
 * @param windowMs   Window duration in ms
 */
export function enforceRateLimit(
  event: any,
  bucket: string,
  limit: number,
  windowMs: number,
): void {
  const ip =
    getHeader(event, "x-forwarded-for")?.split(",")[0].trim() ||
    getHeader(event, "x-real-ip") ||
    event.node?.req?.socket?.remoteAddress ||
    "unknown";

  const key = `${bucket}:${ip}`;
  const result = checkRateLimit(key, limit, windowMs);

  if (!result.allowed) {
    const retryAfterSec = Math.ceil(result.retryAfterMs / 1000);
    setResponseHeader(event, "Retry-After", retryAfterSec);
    throw createError({
      statusCode: 429,
      statusMessage: `Too many requests. Please wait ${retryAfterSec} second${retryAfterSec !== 1 ? "s" : ""} before trying again.`,
    });
  }
}
