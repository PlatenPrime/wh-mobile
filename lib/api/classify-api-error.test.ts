import { describe, expect, it } from "vitest";

import { ApiError } from "./api-error";
import { classifyApiError } from "./classify-api-error";

describe("classifyApiError", () => {
  it("maps 403 to forbidden with role code message", () => {
    const error = new ApiError(403, "Forbidden", {
      code: "INSUFFICIENT_PERMISSIONS",
      message: "nope",
    });
    const classified = classifyApiError(error);
    expect(classified.kind).toBe("forbidden");
    expect(classified.retryable).toBe(false);
    expect(classified.message).toContain("недостатньо прав");
  });

  it("maps 404 to not_found", () => {
    const classified = classifyApiError(new ApiError(404, "Missing"));
    expect(classified.kind).toBe("not_found");
    expect(classified.retryable).toBe(false);
  });

  it("maps 408 to timeout and is retryable", () => {
    const classified = classifyApiError(
      new ApiError(408, "Request timed out. Please try again."),
    );
    expect(classified.kind).toBe("timeout");
    expect(classified.retryable).toBe(true);
  });

  it("maps 5xx to server and is retryable", () => {
    const classified = classifyApiError(new ApiError(503, "upstream"));
    expect(classified.kind).toBe("server");
    expect(classified.retryable).toBe(true);
  });

  it("maps status 0 to network", () => {
    const classified = classifyApiError(new ApiError(0, "offline"));
    expect(classified.kind).toBe("network");
    expect(classified.retryable).toBe(true);
    expect(classified.message).toContain("з'єднання");
  });

  it("maps 401 to unauthorized", () => {
    const classified = classifyApiError(
      new ApiError(401, "Unauthorized", { code: "TOKEN_EXPIRED" }),
    );
    expect(classified.kind).toBe("unauthorized");
    expect(classified.retryable).toBe(false);
    expect(classified.message).toContain("сесія");
  });

  it("detects raw network TypeError", () => {
    const classified = classifyApiError(
      new TypeError("Network request failed"),
    );
    expect(classified.kind).toBe("network");
    expect(classified.retryable).toBe(true);
  });

  it("hides English Failed to fetch fallbacks", () => {
    const classified = classifyApiError(
      new ApiError(400, "Failed to fetch arts"),
    );
    expect(classified.kind).toBe("unknown");
    expect(classified.message).not.toMatch(/Failed to fetch/i);
  });
});
