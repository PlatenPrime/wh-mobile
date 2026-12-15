import { describe, expect, it } from "vitest";
import { formatDisplayNumber } from "./format-display-number";

describe("formatDisplayNumber", () => {
  it("groups thousands for integers", () => {
    expect(formatDisplayNumber(12000)).toBe("12\u00A0000");
  });

  it("keeps small integers plain", () => {
    expect(formatDisplayNumber(0)).toBe("0");
    expect(formatDisplayNumber(42)).toBe("42");
  });

  it("formats decimals without trailing zeros when needed", () => {
    expect(formatDisplayNumber(12.5, { decimals: true })).toBe("12,5");
    expect(formatDisplayNumber(12, { decimals: true })).toBe("12");
  });

  it("returns em dash for nullish and NaN", () => {
    expect(formatDisplayNumber(null)).toBe("—");
    expect(formatDisplayNumber(undefined)).toBe("—");
    expect(formatDisplayNumber(Number.NaN)).toBe("—");
  });
});
