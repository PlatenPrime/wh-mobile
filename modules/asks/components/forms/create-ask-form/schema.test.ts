import { describe, expect, it } from "vitest";
import { createAskFormSchema } from "./schema";

describe("createAskFormSchema artikul", () => {
  it("accepts 12345678 and 1234-5678", () => {
    expect(createAskFormSchema.safeParse({ artikul: "12345678" }).success).toBe(
      true,
    );
    expect(
      createAskFormSchema.safeParse({ artikul: "1234-5678" }).success,
    ).toBe(true);
  });

  it("rejects empty string and incomplete artikul", () => {
    expect(createAskFormSchema.safeParse({ artikul: "" }).success).toBe(false);
    expect(createAskFormSchema.safeParse({ artikul: "1234" }).success).toBe(
      false,
    );
  });

  it("does not treat a barcode-like value as a valid artikul", () => {
    expect(
      createAskFormSchema.safeParse({ artikul: "4820001234567" }).success,
    ).toBe(false);
  });
});
