interface CountRow {
  count: number;
}

export async function hit(
  db: D1Database,
  key: string,
  max: number,
  windowSeconds: number
): Promise<boolean> {
  const now = Math.floor(Date.now() / 1000);
  const row = await db
    .prepare(
      "INSERT INTO rate_limits (key, window_start, count) VALUES (?, ?, 1) " +
        "ON CONFLICT(key) DO UPDATE SET " +
        "window_start = CASE WHEN rate_limits.window_start + ? > ? THEN rate_limits.window_start ELSE ? END, " +
        "count = CASE WHEN rate_limits.window_start + ? > ? THEN rate_limits.count + 1 ELSE 1 END " +
        "RETURNING count"
    )
    .bind(key, now, windowSeconds, now, now, windowSeconds, now)
    .first<CountRow>();
  return row !== null && row.count <= max;
}

export async function takeBack(db: D1Database, key: string): Promise<void> {
  await db
    .prepare("UPDATE rate_limits SET count = MAX(count - 1, 0) WHERE key = ?")
    .bind(key)
    .run();
}

// Online the caller address header is checked first (Part D and step 03).
// Until then every caller shares one count, so a made-up header cannot start a new one.
export async function callerKey(_request: Request): Promise<string> {
  return "local";
}
