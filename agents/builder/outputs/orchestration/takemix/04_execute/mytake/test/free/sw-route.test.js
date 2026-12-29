import { describe, expect, it } from "vitest";
import { SHELL, routeFor } from "../../public/sw-route.js";

describe("service worker routes", () => {
  it("S02-T14 routeFor gives share, shell and pass as specified", () => {
    expect(SHELL.includes("/")).toBe(true);
    expect(SHELL.includes("/help")).toBe(true);
    expect(routeFor("POST", "/share")).toBe("share");
    expect(routeFor("GET", "/")).toBe("shell");
    expect(routeFor("GET", "/help")).toBe("shell");
    expect(routeFor("GET", "/style.css")).toBe("shell");
    expect(routeFor("GET", "/missing.txt")).toBe("pass");
    expect(routeFor("POST", "/")).toBe("pass");
    expect(routeFor("POST", "/share/extra")).toBe("pass");
    expect(routeFor("GET", "/api/me")).toBe("pass");
    expect(routeFor("POST", "/api/me")).toBe("pass");
    expect(routeFor("GET", "/p/abc")).toBe("pass");
    expect(routeFor("GET", "/plus/index.json")).toBe("pass");
    expect(routeFor("GET", "/media/file.png")).toBe("pass");
  });

  it("S02-T14 api, plus, pages and media always pass", () => {
    for (const path of ["/api/me", "/p/abc", "/plus/index.json", "/media/x"]) {
      for (const method of ["GET", "POST", "PUT", "DELETE"]) {
        expect(routeFor(method, path)).toBe("pass");
      }
    }
  });
});
