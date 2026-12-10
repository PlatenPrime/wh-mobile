import { describe, expect, it } from "vitest";
import { hexToRgba, isValidHex, normalizeHex } from "./color-utils";

describe("normalizeHex", () => {
  it("adds # and does not double it", () => {
    expect(normalizeHex("a855f7")).toBe("#a855f7");
    expect(normalizeHex("#a855f7")).toBe("#a855f7");
  });
});

describe("isValidHex", () => {
  it("accepts 6 hex chars with or without #", () => {
    expect(isValidHex("#a855f7")).toBe(true);
    expect(isValidHex("a855f7")).toBe(true);
    expect(isValidHex("A855F7")).toBe(true);
  });

  it("rejects short and invalid values", () => {
    expect(isValidHex("#fff")).toBe(false);
    expect(isValidHex("gggggg")).toBe(false);
    expect(isValidHex("")).toBe(false);
  });
});

describe("hexToRgba", () => {
  it("builds rgba from #a855f7", () => {
    expect(hexToRgba("#a855f7", 0.15)).toBe("rgba(168, 85, 247, 0.15)");
  });
});
