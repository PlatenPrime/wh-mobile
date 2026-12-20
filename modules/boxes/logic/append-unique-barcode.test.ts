import { describe, expect, it } from "vitest";
import { appendUniqueBarcode } from "./append-unique-barcode";

describe("appendUniqueBarcode", () => {
  it("appends a new normalized barcode", () => {
    expect(appendUniqueBarcode(["AAA"], "  BBB  ")).toEqual(["AAA", "BBB"]);
  });

  it("keeps the list unchanged when the barcode already exists", () => {
    expect(appendUniqueBarcode(["AAA", "BBB"], "BBB")).toEqual(["AAA", "BBB"]);
  });

  it("treats whitespace variants as the same barcode", () => {
    expect(appendUniqueBarcode(["AAA"], " A AA ")).toEqual(["AAA"]);
  });

  it("ignores an empty barcode", () => {
    expect(appendUniqueBarcode(["AAA"], "   ")).toEqual(["AAA"]);
  });
});
