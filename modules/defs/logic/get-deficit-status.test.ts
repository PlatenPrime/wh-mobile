import { describe, expect, it } from "vitest";
import { getDeficitStatus } from "./get-deficit-status";

describe("getDeficitStatus", () => {
  it("returns explicit status over thresholds", () => {
    expect(
      getDeficitStatus({
        status: "limited",
        sharikQuant: 1,
        quant: 10,
        defLimit: 20,
      }),
    ).toBe("limited");
    expect(
      getDeficitStatus({
        status: "critical",
        sharikQuant: 100,
        quant: 10,
        defLimit: 20,
      }),
    ).toBe("critical");
  });

  it("is critical when sharikQuant equals quant", () => {
    expect(
      getDeficitStatus({ sharikQuant: 10, quant: 10, defLimit: 20 }),
    ).toBe("critical");
  });

  it("is limited when sharikQuant equals defLimit above quant", () => {
    expect(
      getDeficitStatus({ sharikQuant: 20, quant: 10, defLimit: 20 }),
    ).toBe("limited");
  });

  it("is limited when sharikQuant is strictly between quant and defLimit", () => {
    expect(
      getDeficitStatus({ sharikQuant: 15, quant: 10, defLimit: 20 }),
    ).toBe("limited");
  });

  it("is limited when sharikQuant is above defLimit", () => {
    expect(
      getDeficitStatus({ sharikQuant: 25, quant: 10, defLimit: 20 }),
    ).toBe("limited");
  });
});
