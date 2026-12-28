import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

describe("health", () => {
  it("S00-T1 returns 200 and exactly the health JSON", async () => {
    const response = await exports.default.fetch("http://localhost/api/health");
    expect(response.status).toBe(200);
    expect(await response.text()).toBe('{"ok":true,"app":"mytake"}');
  });

  it("S00-T2 returns 404 not_found for GET /api/nothing", async () => {
    const response = await exports.default.fetch("http://localhost/api/nothing");
    expect(response.status).toBe(404);
    expect(await response.text()).toBe('{"error":"not_found"}');
  });

  it("S00-T3 returns 404 not_found for POST /api/health", async () => {
    const response = await exports.default.fetch("http://localhost/api/health", {
      method: "POST",
      headers: { Origin: "http://localhost" }
    });
    expect(response.status).toBe(404);
    expect(await response.text()).toBe('{"error":"not_found"}');
  });
});
