import { describe, expect, it } from "vitest";
import { normalizeBar } from "./normalize-bar";

describe("normalizeBar", () => {
  it("trims leading and trailing whitespace", () => {
    expect(normalizeBar("  4600123456789  ")).toBe("4600123456789");
  });

  it("removes internal spaces and newlines", () => {
    expect(normalizeBar("4600 1234\n5678")).toBe("460012345678");
  });

  it("keeps hyphenated artikul shape untouched", () => {
    expect(normalizeBar("1234-5678")).toBe("1234-5678");
  });

  it("returns empty string for whitespace-only input", () => {
    expect(normalizeBar(" \n\t ")).toBe("");
  });
});
