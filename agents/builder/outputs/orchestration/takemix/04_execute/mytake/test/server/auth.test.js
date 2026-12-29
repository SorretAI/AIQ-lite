import { exports, env } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";
import { sessionCookie } from "../../src/auth.ts";
import worker from "../../src/index.ts";

const KEY = "correct horse battery staple";

async function hash(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function seedOwner() {
  const now = Math.floor(Date.now() / 1000);
  await env.DB.batch([
    env.DB.prepare("DELETE FROM owner_auth"),
    env.DB.prepare("DELETE FROM sessions"),
    env.DB.prepare("DELETE FROM rate_limits"),
    env.DB.prepare("INSERT INTO owner_auth (id, key_hash, created_at) VALUES (1, ?, ?)").bind(await hash(KEY), now)
  ]);
}

function login(key, headers = {}) {
  return exports.default.fetch("http://localhost/api/login", {
    method: "POST",
    headers: { Origin: "http://localhost", "Content-Type": "application/json", ...headers },
    body: JSON.stringify({ key })
  });
}

async function me(cookie) {
  return exports.default.fetch("http://localhost/api/me", {
    headers: cookie ? { Cookie: cookie } : {}
  });
}

describe("owner sign-in", () => {
  beforeEach(async () => {
    await seedOwner();
  });

  it("S01-T1 a right key returns 200 with an HttpOnly SameSite=Lax cookie and /api/me says owner", async () => {
    const response = await login(KEY);
    expect(response.status).toBe(200);
    const setCookie = response.headers.get("set-cookie");
    expect(setCookie).toMatch(/^mytake_session=/);
    expect(setCookie).toMatch(/HttpOnly/);
    expect(setCookie).toMatch(/SameSite=Lax/);
    expect(setCookie).toMatch(/Max-Age=2592000/);
    expect(setCookie).not.toMatch(/Secure/);
    const cookie = setCookie.split(";")[0];
    const meResponse = await me(cookie);
    expect(meResponse.status).toBe(200);
    expect(await meResponse.json()).toEqual({ level: "owner", signed_in: true });
  });

  it("S01-T2 a wrong key returns 401 wrong_key", async () => {
    const response = await login("wrong key");
    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({ error: "wrong_key" });
  });

  it("S01-T3 the sixth wrong key in 15 minutes returns 429 too_many_tries", async () => {
    for (let i = 0; i < 5; i += 1) {
      const response = await login("wrong key");
      expect(response.status).toBe(401);
      expect(await response.json()).toEqual({ error: "wrong_key" });
    }
    const sixth = await login("wrong key");
    expect(sixth.status).toBe(429);
    expect(await sixth.json()).toEqual({ error: "too_many_tries" });
  });

  it("S01-T4 a POST with another origin or no origin returns 403 bad_origin", async () => {
    const other = await login(KEY, { Origin: "http://evil.example" });
    expect(other.status).toBe(403);
    expect(await other.json()).toEqual({ error: "bad_origin" });

    const none = await exports.default.fetch("http://localhost/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: KEY })
    });
    expect(none.status).toBe(403);
    expect(await none.json()).toEqual({ error: "bad_origin" });

    const logout = await exports.default.fetch("http://localhost/api/logout", {
      method: "POST",
      headers: { Origin: "http://evil.example" }
    });
    expect(logout.status).toBe(403);
    expect(await logout.json()).toEqual({ error: "bad_origin" });
  });

  it("S01-T5 cookie has Secure for a Tailscale hostname and not for localhost", () => {
    const phone = sessionCookie("abc", "phone.example.ts.net", 2592000);
    expect(phone).toMatch(/^mytake_session=abc;/);
    expect(phone).toMatch(/HttpOnly/);
    expect(phone).toMatch(/SameSite=Lax/);
    expect(phone).toMatch(/Path=\//);
    expect(phone).toMatch(/Max-Age=2592000/);
    expect(phone).toMatch(/Secure/);

    const local = sessionCookie("abc", "localhost", 2592000);
    expect(local).not.toMatch(/Secure/);
    const loop = sessionCookie("abc", "127.0.0.1", 2592000);
    expect(loop).not.toMatch(/Secure/);
  });

  it("S01-T6 after logout or expiry the old cookie is free", async () => {
    const first = await login(KEY);
    const cookie = first.headers.get("set-cookie").split(";")[0];
    const out = await exports.default.fetch("http://localhost/api/logout", {
      method: "POST",
      headers: { Origin: "http://localhost", Cookie: cookie }
    });
    expect(out.status).toBe(204);
    const afterLogout = await me(cookie);
    expect(afterLogout.status).toBe(200);
    expect(await afterLogout.json()).toEqual({ level: "free", signed_in: false });

    const second = await login(KEY);
    const secondCookie = second.headers.get("set-cookie").split(";")[0];
    await env.DB.prepare("UPDATE sessions SET expires_at = 0").run();
    const afterExpiry = await me(secondCookie);
    expect(afterExpiry.status).toBe(200);
    expect(await afterExpiry.json()).toEqual({ level: "free", signed_in: false });
  });

  it("S01-T10 login body that is not JSON gets 400 bad_json and over 32 KiB gets 413 too_large", async () => {
    const bad = await exports.default.fetch("http://localhost/api/login", {
      method: "POST",
      headers: { Origin: "http://localhost", "Content-Type": "application/json" },
      body: "{"
    });
    expect(bad.status).toBe(400);
    expect(await bad.json()).toEqual({ error: "bad_json" });

    const large = await exports.default.fetch("http://localhost/api/login", {
      method: "POST",
      headers: { Origin: "http://localhost", "Content-Type": "application/json" },
      body: JSON.stringify({ key: "x".repeat(33000) })
    });
    expect(large.status).toBe(413);
    expect(await large.json()).toEqual({ error: "too_large" });
  });
});

describe("step 02 sign-in fixes", () => {
  beforeEach(async () => {
    await seedOwner();
  });

  it("S02-T1 thirty wrong keys at the same time give exactly five 401 and twenty-five 429", async () => {
    const responses = await Promise.all(Array.from({ length: 30 }, () => login("wrong key")));
    const statuses = responses.map((response) => response.status);
    expect(statuses.filter((status) => status === 401)).toHaveLength(5);
    expect(statuses.filter((status) => status === 429)).toHaveLength(25);
  });

  it("S02-T2 six right sign-ins in a row all give 200 and leave the count at zero", async () => {
    for (let i = 0; i < 6; i += 1) {
      const response = await login(KEY);
      expect(response.status).toBe(200);
    }
    const rows = await env.DB.prepare("SELECT count FROM rate_limits").all();
    for (const row of rows.results) expect(row.count).toBe(0);
  });

  it("S02-T3 after five wrong keys a made-up caller header still gives 429", async () => {
    for (let i = 0; i < 5; i += 1) {
      const response = await login("wrong key");
      expect(response.status).toBe(401);
    }
    const sixth = await login("wrong key", { "CF-Connecting-IP": "198.51.100.9" });
    expect(sixth.status).toBe(429);
    expect(await sixth.json()).toEqual({ error: "too_many_tries" });
  });

  it("S02-T4 a stored buyer session reads as free and not signed in", async () => {
    const now = Math.floor(Date.now() / 1000);
    const token = "buyer-token";
    await env.DB.prepare(
      "INSERT INTO sessions (id_hash, kind, user_id, created_at, expires_at) VALUES (?, 'buyer', ?, ?, ?)"
    )
      .bind(await hash(token), "buyer", now, now + 3600)
      .run();
    const response = await me(`mytake_session=${token}`);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ level: "free", signed_in: false });
  });

  it("S02-T5 a database error answers 500 with exactly the failed JSON", async () => {
    const throwingDb = {
      prepare() {
        throw new Error("boom detail");
      }
    };
    const request = new Request("http://localhost/api/login", {
      method: "POST",
      headers: { Origin: "http://localhost", "Content-Type": "application/json" },
      body: JSON.stringify({ key: KEY })
    });
    const response = await worker.fetch(request, { DB: throwingDb });
    expect(response.status).toBe(500);
    expect(await response.text()).toBe('{"error":"failed"}');
  });

  it("S02-T6 a window that has passed starts again at one", async () => {
    for (let i = 0; i < 5; i += 1) {
      const response = await login("wrong key");
      expect(response.status).toBe(401);
    }
    const now = Math.floor(Date.now() / 1000);
    await env.DB.prepare("UPDATE rate_limits SET window_start = ?").bind(now - 901).run();
    const again = await login("wrong key");
    expect(again.status).toBe(401);
    const row = await env.DB.prepare("SELECT count FROM rate_limits").first();
    expect(row.count).toBe(1);
  });
});
