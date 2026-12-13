import { describe, expect, it } from "vitest";

import { ApiError } from "./api-error";
import { unwrapPaginated } from "./unwrap-paginated";

describe("unwrapPaginated", () => {
  it("normalizes arts-style flat pagination", () => {
    expect(
      unwrapPaginated<{ id: string }>({
        data: [{ id: "1" }],
        total: 10,
        page: 2,
        totalPages: 5,
      }),
    ).toEqual({
      data: [{ id: "1" }],
      total: 10,
      page: 2,
      totalPages: 5,
    });
  });

  it("flattens zones-style nested pagination", () => {
    expect(
      unwrapPaginated<{ id: string }>({
        message: "ok",
        data: [{ id: "1" }],
        pagination: {
          page: 1,
          limit: 20,
          total: 1,
          totalPages: 1,
          hasNext: false,
          hasPrev: false,
        },
      }),
    ).toEqual({
      data: [{ id: "1" }],
      total: 1,
      page: 1,
      totalPages: 1,
      limit: 20,
      hasNext: false,
      hasPrev: false,
    });
  });

  it("throws when data is not an array", () => {
    expect(() => unwrapPaginated({ data: null })).toThrow(ApiError);
  });
});
