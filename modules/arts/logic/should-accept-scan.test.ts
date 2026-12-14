import { describe, expect, it } from "vitest";
import { shouldAcceptScan } from "./should-accept-scan";

describe("shouldAcceptScan", () => {
  it("accepts the first non-empty payload", () => {
    expect(shouldAcceptScan(null, "4600123456789")).toBe(true);
  });

  it("rejects an immediate repeat of the same code", () => {
    expect(shouldAcceptScan("4600123456789", "4600123456789")).toBe(false);
  });

  it("accepts a different code in the same session", () => {
    expect(shouldAcceptScan("4600123456789", "4600000000000")).toBe(true);
  });

  it("rejects an empty payload", () => {
    expect(shouldAcceptScan(null, "")).toBe(false);
  });

  it("accepts the same code again after the session resets", () => {
    expect(shouldAcceptScan(null, "4600123456789")).toBe(true);
  });
});
