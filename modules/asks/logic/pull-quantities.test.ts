import { describe, expect, it } from "vitest";
import { pullQuantities } from "./pull-quantities";

describe("pullQuantities", () => {
  it("keeps positive amounts and creates a pull", () => {
    expect(pullQuantities({ removedQuant: 3, removedBoxes: 1 })).toEqual({
      pullQuant: 3,
      pullBoxes: 1,
      shouldCreatePull: true,
    });
  });

  it("clamps negatives to zero and skips pull when both are empty", () => {
    expect(pullQuantities({ removedQuant: -2, removedBoxes: -1 })).toEqual({
      pullQuant: 0,
      pullBoxes: 0,
      shouldCreatePull: false,
    });
  });

  it("creates a pull when only boxes are positive", () => {
    expect(pullQuantities({ removedQuant: -5, removedBoxes: 2 })).toEqual({
      pullQuant: 0,
      pullBoxes: 2,
      shouldCreatePull: true,
    });
  });

  it("creates a pull when only quant is positive", () => {
    expect(pullQuantities({ removedQuant: 4, removedBoxes: -1 })).toEqual({
      pullQuant: 4,
      pullBoxes: 0,
      shouldCreatePull: true,
    });
  });
});
