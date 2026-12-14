import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { logApiError } from "./api-error-journal";

describe("logApiError", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("logs only method, path, status, and message", () => {
    logApiError({
      method: "GET",
      path: "arts?page=1",
      status: 500,
      message: "Internal Server Error",
    });

    expect(console.error).toHaveBeenCalledTimes(1);
    expect(console.error).toHaveBeenCalledWith("[api]", {
      method: "GET",
      path: "arts?page=1",
      status: 500,
      message: "Internal Server Error",
    });
  });

  it("does not forward Authorization, password, or token even if cast in", () => {
    const leaked = {
      method: "POST",
      path: "auth/login",
      status: 401,
      message: "Unauthorized",
      Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.payload.sig",
      password: "secret-password",
      token: "eyJhbGciOiJIUzI1NiJ9.payload.sig",
      body: { username: "worker", password: "secret-password" },
    };

    logApiError(leaked as Parameters<typeof logApiError>[0]);

    const logged = vi.mocked(console.error).mock.calls[0]?.[1] as Record<
      string,
      unknown
    >;

    expect(logged).toEqual({
      method: "POST",
      path: "auth/login",
      status: 401,
      message: "Unauthorized",
    });
    expect(JSON.stringify(logged)).not.toMatch(
      /Authorization|password|Bearer|eyJ/i,
    );
  });
});
