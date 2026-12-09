const requests = new Map<string, { count: number; resetAt: number }>();

export function isRateLimited(
  key: string,
  limit = 5,
  windowMs = 60_000,
): boolean {
  const now = Date.now();
  const current = requests.get(key);

  if (!current || current.resetAt < now) {
    requests.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (current.count >= limit) return true;
  current.count += 1;

  if (requests.size > 500) {
    for (const [entryKey, entry] of requests) {
      if (entry.resetAt < now) requests.delete(entryKey);
    }
  }

  return false;
}
