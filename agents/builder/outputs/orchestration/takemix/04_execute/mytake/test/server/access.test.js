import { describe, expect, it } from "vitest";
import { FEATURES, LEVELS, allows, siteFor } from "../../src/access.ts";

describe("access", () => {
  it("S01-T7 allows follows the level order and alpha_only blocks free capture", () => {
    expect(LEVELS).toEqual(["free", "pass", "member", "builder", "owner"]);
    expect(FEATURES.take_message).toBe("free");
    expect(FEATURES.all_looks).toBe("pass");
    expect(FEATURES.admin).toBe("owner");

    expect(allows("free", "take_message", { alpha_only: false })).toBe(true);
    expect(allows("free", "all_looks", { alpha_only: false })).toBe(false);
    expect(allows("pass", "all_looks", { alpha_only: false })).toBe(true);
    expect(allows("pass", "admin", { alpha_only: false })).toBe(false);
    expect(allows("owner", "admin", { alpha_only: false })).toBe(true);
    expect(allows("owner", "not_a_feature", { alpha_only: false })).toBe(false);
    expect(allows("not_a_level", "take_message", { alpha_only: false })).toBe(false);

    expect(allows("free", "capture", { alpha_only: true })).toBe(false);
    expect(allows("owner", "capture", { alpha_only: true })).toBe(true);
    expect(allows("free", "publish", { alpha_only: true })).toBe(false);
    expect(allows("owner", "publish", { alpha_only: true })).toBe(true);
    expect(allows("free", "capture", { alpha_only: false })).toBe(true);
    expect(allows("free", "report", { alpha_only: true })).toBe(true);
    expect(siteFor({}).alpha_only).toBe(true);
    expect(siteFor({ ALPHA_ONLY: "true" }).alpha_only).toBe(true);
  });
});
