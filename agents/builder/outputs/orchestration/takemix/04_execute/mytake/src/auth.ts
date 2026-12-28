import { error, randomId, readJson, sha256Hex } from "./http";
import { callerKey, hit, peek } from "./limits";

const COOKIE_NAME = "mytake_session";
const SESSION_MAX_AGE = 2592000;
const LOGIN_MAX = 5;
const LOGIN_WINDOW = 900;

function sameHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function cookieFrom(request: Request): string | null {
  const header = request.headers.get("Cookie");
  if (!header) return null;
  for (const part of header.split(";")) {
    const index = part.indexOf("=");
    if (index < 0) continue;
    if (part.slice(0, index).trim() === COOKIE_NAME) return part.slice(index + 1).trim();
  }
  return null;
}

export function sessionCookie(value: string, hostname: string, maxAge: number): string {
  const parts = [
    `${COOKIE_NAME}=${value}`,
    "HttpOnly",
    "SameSite=Lax",
    "Path=/",
    `Max-Age=${maxAge}`
  ];
  if (hostname !== "localhost" && hostname !== "127.0.0.1") parts.push("Secure");
  return parts.join("; ");
}

export async function login(request: Request, env: Env): Promise<Response> {
  const caller = await callerKey(request);
  const limitKey = `login:${caller}`;
  if (await peek(env.DB, limitKey, LOGIN_MAX, LOGIN_WINDOW)) {
    return error("too_many_tries", 429);
  }
  const body = await readJson(request, 32768);
  const key =
    body !== null && typeof body === "object" && typeof (body as { key?: unknown }).key === "string"
      ? (body as { key: string }).key
      : "";
  const row = await env.DB.prepare("SELECT key_hash FROM owner_auth WHERE id = 1").first<{
    key_hash: string;
  }>();
  const submitted = await sha256Hex(key);
  const matches = row !== null && typeof row.key_hash === "string" && sameHex(submitted, row.key_hash);
  if (!matches) {
    await hit(env.DB, limitKey, LOGIN_MAX, LOGIN_WINDOW);
    return error("wrong_key", 401);
  }

  const now = Math.floor(Date.now() / 1000);
  const token = randomId(32);
  const tokenHash = await sha256Hex(token);
  await env.DB.batch([
    env.DB.prepare("DELETE FROM sessions WHERE expires_at <= ?").bind(now),
    env.DB.prepare(
      "INSERT INTO sessions (id_hash, kind, user_id, created_at, expires_at) VALUES (?, 'owner', ?, ?, ?)"
    ).bind(tokenHash, "owner", now, now + SESSION_MAX_AGE)
  ]);
  const hostname = new URL(request.url).hostname;
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Set-Cookie": sessionCookie(token, hostname, SESSION_MAX_AGE)
    }
  });
}

export async function logout(request: Request, env: Env): Promise<Response> {
  const token = cookieFrom(request);
  if (token) {
    const tokenHash = await sha256Hex(token);
    await env.DB.prepare("DELETE FROM sessions WHERE id_hash = ?").bind(tokenHash).run();
  }
  const hostname = new URL(request.url).hostname;
  return new Response(null, {
    status: 204,
    headers: { "Set-Cookie": sessionCookie("", hostname, 0) }
  });
}

export async function currentUser(
  request: Request,
  env: Env
): Promise<{ level: string; userId: string | null }> {
  const token = cookieFrom(request);
  if (!token) return { level: "free", userId: null };
  const tokenHash = await sha256Hex(token);
  const now = Math.floor(Date.now() / 1000);
  const row = await env.DB.prepare(
    "SELECT kind, user_id FROM sessions WHERE id_hash = ? AND expires_at > ?"
  )
    .bind(tokenHash, now)
    .first<{ kind: string; user_id: string | null }>();
  if (!row) return { level: "free", userId: null };
  if (row.kind === "owner") return { level: "owner", userId: row.user_id ?? "owner" };
  return { level: "free", userId: row.user_id ?? "buyer" };
}
