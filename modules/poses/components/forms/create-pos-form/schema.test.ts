import { describe, expect, it } from "vitest";
import { createPosFormSchema } from "./schema";

const baseValid = {
  quant: 1,
  boxes: 1,
  sklad: "pogrebi",
};

describe("createPosFormSchema artikul", () => {
  it("accepts 12345678 and 1234-5678", () => {
    expect(
      createPosFormSchema.safeParse({ ...baseValid, artikul: "12345678" })
        .success,
    ).toBe(true);
    expect(
      createPosFormSchema.safeParse({ ...baseValid, artikul: "1234-5678" })
        .success,
    ).toBe(true);
  });

  it("rejects empty string and incomplete artikul", () => {
    expect(
      createPosFormSchema.safeParse({ ...baseValid, artikul: "" }).success,
    ).toBe(false);
    expect(
      createPosFormSchema.safeParse({ ...baseValid, artikul: "1234" }).success,
    ).toBe(false);
  });

  it("does not treat a barcode-like value as a valid artikul", () => {
    expect(
      createPosFormSchema.safeParse({
        ...baseValid,
        artikul: "4820001234567",
      }).success,
    ).toBe(false);
  });
});
