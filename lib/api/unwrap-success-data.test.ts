import { describe, expect, it } from "vitest";

import { ApiError } from "./api-error";
import { unwrapSuccessData } from "./unwrap-success-data";

describe("unwrapSuccessData", () => {
  it("unwraps { success, data }", () => {
    expect(
      unwrapSuccessData<{ id: string }>({
        success: true,
        data: { id: "1" },
      }),
    ).toEqual({ id: "1" });
  });

  it("unwraps { data }", () => {
    expect(unwrapSuccessData<{ id: string }>({ data: { id: "2" } })).toEqual({
      id: "2",
    });
  });

  it("passes through bare payload", () => {
    expect(unwrapSuccessData<{ id: string }>({ id: "3" })).toEqual({ id: "3" });
  });

  it("throws on null", () => {
    expect(() => unwrapSuccessData(null)).toThrow(ApiError);
  });
});
