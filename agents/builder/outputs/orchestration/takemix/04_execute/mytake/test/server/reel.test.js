import { env } from "cloudflare:workers";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import worker from "../../src/index.ts";

const HELPER = "http://127.0.0.1:8791/reel";
const OWNER = "owner-token";
const OTHER = "other-token";

async function hash(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const calls = [];
let reply;

function helperSays(answer, status = 200) {
  reply = async () => new Response(JSON.stringify(answer), { status });
}

async function ask(method, { base = "http://localhost", token = OWNER, body, headers = {} } = {}) {
  const response = await worker.fetch(new Request(`${base}/api/reel`, {
    method,
    headers: {
      ...(token ? { Cookie: `mytake_session=${token}` } : {}),
      ...(method === "GET" ? {} : { Origin: base, "Content-Type": "application/json" }),
      ...headers
    },
    body
  }), env);
  return { status: response.status, data: await response.json() };
}

const send = (text, options) => ask("POST", { body: JSON.stringify({ text }), ...options });

beforeEach(async () => {
  const now = Math.floor(Date.now() / 1000);
  await env.DB.prepare("DELETE FROM sessions").run();
  for (const [token, kind] of [[OWNER, "owner"], [OTHER, "buyer"]]) {
    await env.DB.prepare("INSERT INTO sessions (id_hash, kind, user_id, created_at, expires_at) VALUES (?, ?, ?, ?, ?)")
      .bind(await hash(token), kind, kind, now, now + 600).run();
  }
  calls.length = 0;
  helperSays({ status: "working" });
  vi.stubGlobal("fetch", async (url, init) => {
    calls.push({ url: String(url), init });
    return reply();
  });
});

afterEach(() => vi.unstubAllGlobals());

describe("/api/reel", () => {
  it("R1b-B2 sends the owner's text to the helper with only X-MyTake, no redirects and a time limit", async () => {
    for (const base of ["http://localhost", "http://127.0.0.1:8787"]) {
      calls.length = 0;
      const answer = await send("a link", {
        base,
        headers: { "User-Agent": "browser", "Sec-Fetch-Site": "same-origin", "X-Other": "1" }
      });
      expect(answer).toEqual({ status: 200, data: { status: "working" } });
      expect(calls).toHaveLength(1);
      const [{ url, init }] = calls;
      expect(url).toBe(HELPER);
      expect(init.method).toBe("POST");
      expect(init.redirect).toBe("manual");
      expect(init.signal).toBeInstanceOf(AbortSignal);
      expect(Object.fromEntries(new Headers(init.headers))).toEqual({
        "content-type": "application/json",
        "x-mytake": "1"
      });
      expect(JSON.parse(init.body)).toEqual({ text: "a link" });
    }
  });

  it("R1b-B2 passes on the helper's answer and status", async () => {
    helperSays({ status: "failed", reason_code: "private" });
    expect(await ask("GET")).toEqual({ status: 200, data: { status: "failed", reason_code: "private" } });
    expect(calls[0].init.method).toBe("GET");
    expect(calls[0].init.body).toBeUndefined();
    expect(Object.fromEntries(new Headers(calls[0].init.headers))).toEqual({ "x-mytake": "1" });
    helperSays({ error: "bad_text" }, 400);
    expect(await send("x")).toEqual({ status: 400, data: { error: "bad_text" } });
  });

  it("R1b-B1 another address is not_found and the helper is not called", async () => {
    for (const base of ["https://mytake.example", "http://192.168.1.5:8787", "http://[::1]:8787", "http://localhost.example"]) {
      for (const method of ["GET", "POST"]) {
        const answer = method === "GET" ? await ask("GET", { base }) : await send("x", { base });
        expect(answer, `${method} ${base}`).toEqual({ status: 404, data: { error: "not_found" } });
      }
      expect(await ask("GET", { base, token: null })).toEqual({ status: 404, data: { error: "not_found" } });
    }
    expect(calls).toHaveLength(0);
  });

  it("R1b-B1 signed out or not the owner is forbidden and the helper is not called", async () => {
    for (const token of [null, "unknown", OTHER]) {
      expect(await ask("GET", { token })).toEqual({ status: 403, data: { error: "forbidden" } });
      expect(await send("x", { token })).toEqual({ status: 403, data: { error: "forbidden" } });
    }
    expect(calls).toHaveLength(0);
  });

  it("R1b-B1 POST keeps the same-origin check", async () => {
    for (const Origin of ["https://evil.example", "http://localhost:9999", ""]) {
      const answer = await send("x", { headers: { Origin } });
      expect(answer).toEqual({ status: 403, data: { error: "bad_origin" } });
    }
    expect(calls).toHaveLength(0);
  });

  it("R1b-B1 text must be a string of 1 to 4,096 characters", async () => {
    const bad = [
      JSON.stringify({}), JSON.stringify({ text: 5 }), JSON.stringify({ text: "" }), JSON.stringify(null),
      JSON.stringify({ text: "x".repeat(4097) }), JSON.stringify({ text: "x".repeat(40000) }), "not json", ""
    ];
    for (const body of bad) {
      expect(await ask("POST", { body }), body.slice(0, 40)).toEqual({ status: 400, data: { error: "bad_text" } });
    }
    expect(calls).toHaveLength(0);
    expect((await send("\u{1F600}".repeat(4096))).status).toBe(200);
    expect(calls).toHaveLength(1);
  });

  it("R1b-B2 no answer from the helper is 503 helper_off", async () => {
    const cases = {
      "nothing listens": async () => {
        throw new TypeError("Network connection lost");
      },
      "too slow": async () => {
        throw new DOMException("timed out", "TimeoutError");
      },
      "a redirect": async () => new Response(null, { status: 302, headers: { Location: "https://evil.example/" } }),
      "a redirect with JSON": async () => new Response("{}", { status: 302 }),
      "not JSON": async () => new Response("<html></html>"),
      "a bare 403": async () => new Response("", { status: 403 })
    };
    for (const [name, answer] of Object.entries(cases)) {
      reply = answer;
      expect(await ask("GET"), name).toEqual({ status: 503, data: { error: "helper_off" } });
      expect(await send("x"), name).toEqual({ status: 503, data: { error: "helper_off" } });
    }
    expect(calls.every((call) => call.url === HELPER)).toBe(true);
  });

  const link = "https://example.com/post";
  const save = (pasted, options) => ask("POST", { body: JSON.stringify({ text: link, pasted }), ...options });

  it("R1c-B1 pasted goes on unchanged with its text, and nothing else does", async () => {
    for (const pasted of ["  words\n", "x".repeat(20000), "\u{1F600}".repeat(20000), "\u0001".repeat(20000)]) {
      calls.length = 0;
      expect((await save(pasted)).status, pasted.slice(0, 8)).toBe(200);
      expect(JSON.parse(calls[0].init.body)).toEqual({ text: link, pasted });
    }
    calls.length = 0;
    await ask("POST", { body: JSON.stringify({ text: link, pasted: "words", extra: "no" }) });
    expect(JSON.parse(calls[0].init.body)).toEqual({ text: link, pasted: "words" });
  });

  it("R1c-B1 pasted must be a string of 1 to 20,000 characters", async () => {
    for (const pasted of ["x".repeat(20001), "", 5, null, ["words"]]) {
      expect(await save(pasted), String(pasted).slice(0, 20)).toEqual({ status: 400, data: { error: "bad_text" } });
    }
    expect(calls).toHaveLength(0);
  });

  it("R1c-B1 with pasted the address, owner and same-origin checks stay", async () => {
    expect(await save("words", { base: "https://mytake.example" })).toEqual({ status: 404, data: { error: "not_found" } });
    for (const token of [null, OTHER]) {
      expect(await save("words", { token })).toEqual({ status: 403, data: { error: "forbidden" } });
    }
    expect(await save("words", { headers: { Origin: "https://evil.example" } }))
      .toEqual({ status: 403, data: { error: "bad_origin" } });
    expect(calls).toHaveLength(0);
  });

  it("R1c-B1 counts all incoming bytes, including whitespace, before forwarding", async () => {
    for (const [fields, limit] of [
      [{ text: "á😀" }, 32768],
      [{ text: "á😀", pasted: "ñ" }, 152768]
    ]) {
      const json = JSON.stringify(fields).replace("á", "\\u00e1");
      const exact = json + " ".repeat(limit - new TextEncoder().encode(json).length);
      calls.length = 0;
      expect((await ask("POST", { body: exact })).status).toBe(200);
      expect(JSON.parse(calls[0].init.body)).toEqual(fields);

      // Chunked input with a misleading length. The final byte alone puts it over.
      const body = new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode(exact));
          controller.enqueue(new Uint8Array([10]));
          controller.close();
        }
      });
      expect(await ask("POST", { body, headers: { "Content-Length": "1" } }))
        .toEqual({ status: 400, data: { error: "bad_text" } });
      expect(calls).toHaveLength(1);
    }
  });

  it("R1c-B1 validates both code point limits independently of JSON encoding", async () => {
    for (const char of ["a", "ñ", "😀", "\u0001"]) {
      const text = char.repeat(4096);
      const pasted = char.repeat(20000);
      calls.length = 0;
      for (const fields of [{ text: char, pasted: char }, { text }, { text, pasted }]) {
        expect((await ask("POST", { body: JSON.stringify(fields) })).status).toBe(200);
        expect(JSON.parse(calls.at(-1).init.body)).toEqual(fields);
      }
      for (const fields of [{ text: text + char, pasted }, { text, pasted: pasted + char }]) {
        expect(await ask("POST", { body: JSON.stringify(fields) }))
          .toEqual({ status: 400, data: { error: "bad_text" } });
      }
      expect(calls).toHaveLength(3);
    }
  });

  it("R1c-B2 the codes of any link pass through as the helper gave them", async () => {
    helperSays({ status: "no_link" });
    expect(await send("words")).toEqual({ status: 200, data: { status: "no_link" } });
    for (const reason_code of ["no_link", "address_refused", "page_timeout", "not_a_page", "sign_in_needed", "paste_refused"]) {
      const said = { status: "failed", reason_code };
      if (reason_code === "sign_in_needed") said.reel = { site: "example.com", link };
      helperSays(said);
      expect(await ask("GET"), reason_code).toEqual({ status: 200, data: said });
    }
  });

  it("R1b-B1 only GET and POST exist", async () => {
    expect((await ask("PUT", { body: "{}" })).status).toBe(404);
    expect(calls).toHaveLength(0);
  });
});
