import { describe, expect, it } from "vitest";
import { readShare } from "../../public/intake.js";

const BOUNDARY = "----mytakeboundary";

function buildBody(parts) {
  let body = "";
  for (const part of parts) {
    body += `--${BOUNDARY}\r\n`;
    if (part.filename) {
      body += `Content-Disposition: form-data; name="${part.name}"; filename="${part.filename}"\r\n`;
      body += `Content-Type: ${part.type || "application/octet-stream"}\r\n\r\n`;
      body += `${part.value}\r\n`;
    } else {
      body += `Content-Disposition: form-data; name="${part.name}"\r\n\r\n${part.value}\r\n`;
    }
  }
  body += `--${BOUNDARY}--\r\n`;
  return body;
}

function shareRequest(parts) {
  return new Request("https://mytake.test/share", {
    method: "POST",
    headers: { "Content-Type": `multipart/form-data; boundary=${BOUNDARY}` },
    body: buildBody(parts)
  });
}

describe("share intake", () => {
  it("S02-T15 keeps a link inside text unchanged and turns blank or missing fields into empty strings", async () => {
    const text = "Read this https://example.org/story?x=1&y=2\nSecond line";
    const first = await readShare(
      shareRequest([
        { name: "title", value: "" },
        { name: "text", value: text }
      ])
    );
    expect(first).toEqual({ ok: true, item: { title: "", text, url: "" } });

    const second = await readShare(
      shareRequest([
        { name: "url", value: "" },
        { name: "title", value: "  Keep  " }
      ])
    );
    expect(second).toEqual({ ok: true, item: { title: "  Keep  ", text: "", url: "" } });
  });

  it("S02-T16 refuses a file, repeated field, unknown field, large body, long text, blank share and unreadable body", async () => {
    expect(
      await readShare(
        shareRequest([
          { name: "title", value: "x" },
          { name: "attachment", filename: "a.txt", type: "text/plain", value: "hello" }
        ])
      )
    ).toEqual({ ok: false, code: "has_file" });

    expect(
      await readShare(
        shareRequest([
          { name: "title", value: "a" },
          { name: "title", value: "b" }
        ])
      )
    ).toEqual({ ok: false, code: "repeated" });

    expect(
      await readShare(
        shareRequest([
          { name: "title", value: "a" },
          { name: "extra", value: "b" }
        ])
      )
    ).toEqual({ ok: false, code: "unknown_field" });

    expect(await readShare(shareRequest([{ name: "text", value: "a".repeat(40000) }]))).toEqual({
      ok: false,
      code: "too_large"
    });

    expect(await readShare(shareRequest([{ name: "text", value: "a".repeat(8193) }]))).toEqual({
      ok: false,
      code: "too_long"
    });
    expect(await readShare(shareRequest([{ name: "url", value: "u".repeat(2049) }]))).toEqual({
      ok: false,
      code: "too_long"
    });

    expect(
      await readShare(
        shareRequest([
          { name: "title", value: "   " },
          { name: "text", value: "\n\t" },
          { name: "url", value: "" }
        ])
      )
    ).toEqual({ ok: false, code: "empty" });
    expect(await readShare(shareRequest([]))).toEqual({ ok: false, code: "empty" });

    const unreadable = new Request("https://mytake.test/share", {
      method: "POST",
      headers: { "Content-Type": `multipart/form-data; boundary=${BOUNDARY}` },
      body: "this is not multipart"
    });
    expect(await readShare(unreadable)).toEqual({ ok: false, code: "bad_share" });
  });
});
