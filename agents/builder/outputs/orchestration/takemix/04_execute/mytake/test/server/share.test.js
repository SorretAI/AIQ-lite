import { exports, env } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";

const KEY = "share test key";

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

async function ownerCookie() {
  const response = await exports.default.fetch("http://localhost/api/login", {
    method: "POST",
    headers: { Origin: "http://localhost", "Content-Type": "application/json" },
    body: JSON.stringify({ key: KEY })
  });
  return response.headers.get("set-cookie").split(";")[0];
}

describe("share fallback and caller check", () => {
  beforeEach(async () => {
    await seedOwner();
  });

  it("S02-T17 POST /share skips the origin check and sends 303 to the lost address; other POSTs still need origin", async () => {
    const noOrigin = await exports.default.fetch("http://localhost/share", {
      method: "POST",
      redirect: "manual"
    });
    expect(noOrigin.status).toBe(303);
    expect(noOrigin.headers.get("location")).toBe("/?shared=lost");

    const otherOrigin = await exports.default.fetch("http://localhost/share", {
      method: "POST",
      headers: { Origin: "http://evil.example" },
      redirect: "manual"
    });
    expect(otherOrigin.status).toBe(303);
    expect(otherOrigin.headers.get("location")).toBe("/?shared=lost");

    const refused = await exports.default.fetch("http://localhost/api/logout", { method: "POST" });
    expect(refused.status).toBe(403);
    expect(await refused.json()).toEqual({ error: "bad_origin" });
  });

  it("T-e POST /shareX and POST /share/x without origin give 403", async () => {
    for (const path of ["/shareX", "/share/x"]) {
      const response = await exports.default.fetch(`http://localhost${path}`, {
        method: "POST",
        redirect: "manual"
      });
      expect(response.status).toBe(403);
      expect(await response.json()).toEqual({ error: "bad_origin" });
    }
  });

  it("S02-T18 /api/caller-check is 403 for others; the owner gets both answers and never the address", async () => {
    const signedOut = await exports.default.fetch("http://localhost/api/caller-check");
    expect(signedOut.status).toBe(403);
    expect(await signedOut.json()).toEqual({ error: "forbidden" });

    const cookie = await ownerCookie();

    const absent = await exports.default.fetch("http://localhost/api/caller-check", {
      headers: { Cookie: cookie }
    });
    expect(absent.status).toBe(200);
    expect(await absent.json()).toEqual({ present: false, made_up_accepted: false });

    const present = await exports.default.fetch("http://localhost/api/caller-check", {
      headers: { Cookie: cookie, "CF-Connecting-IP": "198.51.100.23" }
    });
    const presentText = await present.text();
    expect(present.status).toBe(200);
    expect(JSON.parse(presentText)).toEqual({ present: true, made_up_accepted: false });
    expect(presentText).not.toContain("198.51.100.23");

    const madeUp = await exports.default.fetch("http://localhost/api/caller-check", {
      headers: { Cookie: cookie, "CF-Connecting-IP": "203.0.113.7" }
    });
    const madeUpText = await madeUp.text();
    expect(madeUp.status).toBe(200);
    expect(JSON.parse(madeUpText)).toEqual({ present: true, made_up_accepted: true });
    expect(madeUpText).not.toContain("203.0.113.7");
  });
});
