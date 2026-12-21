import { describe, expect, it } from "vitest";
import { ARTIKUL_INCOMPLETE_MESSAGE, createPosFormSchema } from "./schema";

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

  it("rejects empty string", () => {
    expect(
      createPosFormSchema.safeParse({ ...baseValid, artikul: "" }).success,
    ).toBe(false);
  });

  it("rejects a barcode-like value that is not a complete artikul", () => {
    const result = createPosFormSchema.safeParse({
      ...baseValid,
      artikul: "4820001234567",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe(ARTIKUL_INCOMPLETE_MESSAGE);
    }
  });

  it("rejects incomplete artikul", () => {
    const result = createPosFormSchema.safeParse({
      ...baseValid,
      artikul: "1234",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe(ARTIKUL_INCOMPLETE_MESSAGE);
    }
  });
});
