import { currentUser } from "./auth";
import { error, json, readJson } from "./http";

// The helper on this computer (`mytake-reel serve`). Online the route does not exist.
const HELPER = "http://127.0.0.1:8791/reel";
const HELPER_MS = 10000;
const MAX_TEXT = 4096;
const MAX_PASTED = 20000;
// One character can take 6 bytes in JSON, so a full `pasted` needs more than readJson's usual limit.
const MAX_BODY = 32768 + 6 * MAX_PASTED;

export async function reel(request: Request, env: Env): Promise<Response> {
  const host = new URL(request.url).hostname;
  if (host !== "localhost" && host !== "127.0.0.1") return error("not_found", 404);
  const user = await currentUser(request, env);
  if (user.level !== "owner") return error("forbidden", 403);

  if (request.method !== "POST") return ask({ method: "GET" });
  let body: unknown;
  try {
    body = await readJson(request, MAX_BODY);
  } catch {
    return error("bad_text", 400);
  }
  const { text, pasted } = (body ?? {}) as { text?: unknown; pasted?: unknown };
  if (!fits(text, MAX_TEXT) || (pasted !== undefined && !fits(pasted, MAX_PASTED))) {
    return error("bad_text", 400);
  }
  // Without `pasted`, JSON.stringify leaves the key out.
  return ask({ method: "POST", body: JSON.stringify({ text, pasted }) });
}

function fits(value: unknown, max: number): boolean {
  return typeof value === "string" && value !== "" && Array.from(value).length <= max;
}

// Only our own headers go out: nothing the browser sent is forwarded.
async function ask(init: { method: string; body?: string }): Promise<Response> {
  const headers: Record<string, string> = { "X-MyTake": "1" };
  if (init.body !== undefined) headers["Content-Type"] = "application/json";
  try {
    const answer = await fetch(HELPER, {
      ...init,
      headers,
      redirect: "manual",
      signal: AbortSignal.timeout(HELPER_MS)
    });
    if (answer.status >= 300 && answer.status < 400) return error("helper_off", 503);
    return json(await answer.json(), answer.status);
  } catch {
    return error("helper_off", 503);
  }
}
