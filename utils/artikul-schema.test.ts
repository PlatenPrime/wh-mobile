import { describe, expect, it } from "vitest";
import {
  ARTIKUL_INCOMPLETE_MESSAGE,
  artikulFieldSchema,
} from "./artikul-schema";

describe("artikulFieldSchema", () => {
  it("accepts 12345678 and 1234-5678", () => {
    expect(artikulFieldSchema.safeParse("12345678").success).toBe(true);
    expect(artikulFieldSchema.safeParse("1234-5678").success).toBe(true);
  });

  it("rejects empty string with required message", () => {
    const result = artikulFieldSchema.safeParse("");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe("Артикул є обов'язковим");
    }
  });

  it("rejects incomplete artikul with incomplete message", () => {
    const result = artikulFieldSchema.safeParse("1234");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe(ARTIKUL_INCOMPLETE_MESSAGE);
    }
  });

  it("rejects barcode-like value until resolved to a complete artikul", () => {
    const result = artikulFieldSchema.safeParse("4820001234567");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe(ARTIKUL_INCOMPLETE_MESSAGE);
    }
  });
});
