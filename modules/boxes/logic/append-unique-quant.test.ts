import { describe, expect, it } from "vitest";
import { appendUniqueQuant } from "./append-unique-quant";

describe("appendUniqueQuant", () => {
  it("appends a new positive quant and sorts the list", () => {
    expect(appendUniqueQuant([24, 6], 12)).toEqual([6, 12, 24]);
  });

  it("does not duplicate an existing quant", () => {
    expect(appendUniqueQuant([12, 6], 12)).toEqual([6, 12]);
  });

  it("rejects zero, negative, and non-finite values", () => {
    expect(appendUniqueQuant([6], 0)).toEqual([6]);
    expect(appendUniqueQuant([6], -3)).toEqual([6]);
    expect(appendUniqueQuant([6], Number.NaN)).toEqual([6]);
  });
});
