import { sha256Hex } from "./http";

interface LimitRow {
  window_start: number;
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
    .prepare("SELECT window_start, count FROM rate_limits WHERE key = ?")
    .bind(key)
    .first<LimitRow>();
  if (row && row.window_start + windowSeconds > now) {
    if (row.count >= max) return false;
    await db.prepare("UPDATE rate_limits SET count = count + 1 WHERE key = ?").bind(key).run();
    return true;
  }
  if (max <= 0) return false;
  await db
    .prepare(
      "INSERT INTO rate_limits (key, window_start, count) VALUES (?, ?, 1) " +
        "ON CONFLICT(key) DO UPDATE SET window_start = excluded.window_start, count = 1"
    )
    .bind(key, now)
    .run();
  return true;
}

export async function peek(
  db: D1Database,
  key: string,
  max: number,
  windowSeconds: number
): Promise<boolean> {
  const now = Math.floor(Date.now() / 1000);
  const row = await db
    .prepare("SELECT window_start, count FROM rate_limits WHERE key = ?")
    .bind(key)
    .first<LimitRow>();
  if (!row) return false;
  if (row.window_start + windowSeconds <= now) return false;
  return row.count >= max;
}

export async function callerKey(request: Request): Promise<string> {
  return sha256Hex(request.headers.get("CF-Connecting-IP") ?? "local");
}
