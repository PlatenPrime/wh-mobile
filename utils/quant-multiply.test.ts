import { describe, expect, it } from "vitest";
import {
  appendMultiplyOperator,
  filterQuantMultiplyInput,
  isQuantExpressionSubmittable,
  multiplyQuant,
  normalizeQuantMultiplyInput,
  parseQuantExpression,
} from "./quant-multiply";

describe("multiplyQuant", () => {
  it("multiplies two positive integers", () => {
    expect(multiplyQuant(20, 4)).toBe(80);
    expect(multiplyQuant(20, 1)).toBe(20);
  });

  it("rejects non-positive or non-integer sides", () => {
    expect(multiplyQuant(20, 0)).toBeNull();
    expect(multiplyQuant(0, 4)).toBeNull();
    expect(multiplyQuant(-20, 4)).toBeNull();
    expect(multiplyQuant(20.5, 4)).toBeNull();
  });
});

describe("filterQuantMultiplyInput", () => {
  it("keeps digits and a single multiply operator", () => {
    expect(filterQuantMultiplyInput("20*4")).toBe("20*4");
    expect(filterQuantMultiplyInput("20x4")).toBe("204");
    expect(filterQuantMultiplyInput("20**4")).toBe("20*4");
  });

  it("drops a leading star", () => {
    expect(filterQuantMultiplyInput("*4")).toBe("4");
  });

  it("does not strip leading zeros mid-edit", () => {
    expect(filterQuantMultiplyInput("020*04")).toBe("020*04");
  });
});

describe("appendMultiplyOperator", () => {
  it("appends a star after a number", () => {
    expect(appendMultiplyOperator("20")).toBe("20*");
  });

  it("does not add a second star or a star on empty input", () => {
    expect(appendMultiplyOperator("20*")).toBe("20*");
    expect(appendMultiplyOperator("20*4")).toBe("20*4");
    expect(appendMultiplyOperator("")).toBe("");
  });
});

describe("parseQuantExpression", () => {
  it("parses a plain quantity", () => {
    expect(parseQuantExpression("20")).toEqual({ status: "plain", quant: 20 });
  });

  it("parses 20*4 as product and box count", () => {
    expect(parseQuantExpression("20*4")).toEqual({
      status: "multiply",
      left: 20,
      right: 4,
      quant: 80,
    });
  });

  it("treats 20* as incomplete", () => {
    expect(parseQuantExpression("20*")).toEqual({
      status: "incomplete",
      left: 20,
    });
    expect(isQuantExpressionSubmittable("20*")).toBe(false);
  });

  it("rejects zero sides", () => {
    expect(parseQuantExpression("0")).toEqual({ status: "invalid" });
    expect(parseQuantExpression("20*0")).toEqual({ status: "invalid" });
  });

  it("returns empty for a blank value", () => {
    expect(parseQuantExpression("")).toEqual({ status: "empty" });
  });
});

describe("normalizeQuantMultiplyInput", () => {
  it("collapses a complete multiply to the product", () => {
    expect(normalizeQuantMultiplyInput("20*4")).toBe("80");
  });

  it("keeps an incomplete multiply so blur does not undo the star", () => {
    expect(normalizeQuantMultiplyInput("20*")).toBe("20*");
    expect(normalizeQuantMultiplyInput("020*")).toBe("20*");
  });

  it("strips leading zeros on a plain value", () => {
    expect(normalizeQuantMultiplyInput("020")).toBe("20");
  });
});
