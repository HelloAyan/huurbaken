/**
 * Sliding-window rate limiter kept in memory.
 *
 * On serverless hosting each instance has its own memory, so this is a
 * best-effort brake against form spam, not a hard guarantee. Swap the
 * store for Redis/Upstash when stricter limits are needed; the
 * interface stays the same.
 */
export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, number[]>();

  return {
    /** Records a hit for `key`. Returns false when the key is over its limit. */
    take(key: string, now = Date.now()): boolean {
      const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
      if (recent.length >= limit) {
        hits.set(key, recent);
        return false;
      }
      recent.push(now);
      hits.set(key, recent);

      // Keep the map from growing without bound on long-lived instances.
      if (hits.size > 5_000) {
        for (const [k, times] of hits) {
          if (times.every((time) => now - time >= windowMs)) hits.delete(k);
        }
      }
      return true;
    },
  };
}
