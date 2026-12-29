const MAX_BYTES = 32768;
const MAX_TOTAL = 8192;
const MAX_URL = 2048;
const FIELDS = new Set(["title", "text", "url"]);

function refused(code) {
  return { ok: false, code };
}

export async function readShare(request) {
  const contentType = request.headers.get("content-type") || "";
  if (!request.body) return refused("bad_share");
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) {
        await reader.cancel();
        return refused("too_large");
      }
      chunks.push(value);
    }
  } catch {
    return refused("bad_share");
  }

  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  let form;
  try {
    form = await new Response(bytes, { headers: { "Content-Type": contentType } }).formData();
  } catch {
    return refused("bad_share");
  }

  const item = { title: "", text: "", url: "" };
  const seen = new Set();
  for (const [name, value] of form.entries()) {
    if (typeof value !== "string") return refused("has_file");
    if (!FIELDS.has(name)) return refused("unknown_field");
    if (seen.has(name)) return refused("repeated");
    seen.add(name);
    item[name] = value;
  }

  const total =
    [...item.title].length + [...item.text].length + [...item.url].length;
  if (total > MAX_TOTAL || [...item.url].length > MAX_URL) return refused("too_long");
  if (item.title.trim() === "" && item.text.trim() === "" && item.url.trim() === "") {
    return refused("empty");
  }
  return { ok: true, item };
}
