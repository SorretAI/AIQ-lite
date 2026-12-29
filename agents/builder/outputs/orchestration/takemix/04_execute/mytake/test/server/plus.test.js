import { exports, env } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";

const KEY = "plus test key";

async function hash(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function ownerCookie() {
  const now = Math.floor(Date.now() / 1000);
  await env.DB.batch([
    env.DB.prepare("DELETE FROM owner_auth"),
    env.DB.prepare("DELETE FROM sessions"),
    env.DB.prepare("DELETE FROM rate_limits"),
    env.DB.prepare("INSERT INTO owner_auth (id, key_hash, created_at) VALUES (1, ?, ?)").bind(await hash(KEY), now)
  ]);
  const response = await exports.default.fetch("http://localhost/api/login", {
    method: "POST",
    headers: { Origin: "http://localhost", "Content-Type": "application/json" },
    body: JSON.stringify({ key: KEY })
  });
  return response.headers.get("set-cookie").split(";")[0];
}

describe("plus static files", () => {
  beforeEach(async () => {
    await env.DB.batch([
      env.DB.prepare("DELETE FROM owner_auth"),
      env.DB.prepare("DELETE FROM sessions"),
      env.DB.prepare("DELETE FROM rate_limits")
    ]);
  });

  it("S01-T9 /plus/index.json is 200 for the owner and 403 with no session", async () => {
    const cookie = await ownerCookie();
    const allowed = await exports.default.fetch("http://localhost/plus/index.json", {
      headers: { Cookie: cookie }
    });
    expect(allowed.status).toBe(200);
    expect(await allowed.text()).toBe("{}");

    const refused = await exports.default.fetch("http://localhost/plus/index.json");
    expect(refused.status).toBe(403);
    expect(await refused.json()).toEqual({ error: "forbidden" });
  });
});
