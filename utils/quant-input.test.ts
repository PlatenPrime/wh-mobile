import { describe, expect, it } from "vitest";
import {
  filterDigitsInput,
  filterQuantInput,
  normalizeDigitsInput,
  normalizeQuantInput,
} from "./quant-input";

describe("filterQuantInput", () => {
  it("allows digits and a single leading minus", () => {
    expect(filterQuantInput("12")).toBe("12");
    expect(filterQuantInput("-12")).toBe("-12");
    expect(filterQuantInput("-")).toBe("-");
  });

  it("drops a minus in the middle", () => {
    expect(filterQuantInput("1-2")).toBe("12");
  });

  it("does not strip leading zeros mid-edit", () => {
    expect(filterQuantInput("007")).toBe("007");
  });
});

describe("normalizeQuantInput", () => {
  it("turns empty string and lone minus into empty on blur", () => {
    expect(normalizeQuantInput("")).toBe("");
    expect(normalizeQuantInput("-")).toBe("");
  });

  it("strips leading zeros on blur", () => {
    expect(normalizeQuantInput("007")).toBe("7");
    expect(normalizeQuantInput("-007")).toBe("-7");
    expect(normalizeQuantInput("0")).toBe("0");
  });
});

describe("filterDigitsInput / normalizeDigitsInput", () => {
  it("does not accept a minus", () => {
    expect(filterDigitsInput("-12")).toBe("12");
    expect(filterDigitsInput("1-2a")).toBe("12");
  });

  it("strips leading zeros but keeps a single zero", () => {
    expect(normalizeDigitsInput("007")).toBe("7");
    expect(normalizeDigitsInput("0")).toBe("0");
    expect(normalizeDigitsInput("")).toBe("");
  });
});
