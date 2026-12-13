import { afterEach, describe, expect, it, vi } from "vitest";
import {
  decodeToken,
  getTimeUntilExpiry,
  getTokenExpiry,
  isTokenExpired,
} from "./token";

function encodeBase64Url(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function makeFixtureToken(payload: Record<string, unknown>): string {
  const header = encodeBase64Url(JSON.stringify({ alg: "none", typ: "JWT" }));
  const body = encodeBase64Url(JSON.stringify(payload));
  return `${header}.${body}.signature`;
}

afterEach(() => {
  vi.useRealTimers();
});

describe("decodeToken", () => {
  it("returns null for a broken string without throwing", () => {
    expect(decodeToken("not-a-jwt")).toBeNull();
    expect(decodeToken("a.b")).toBeNull();
  });

  it("decodes a three-part fixture payload", () => {
    const token = makeFixtureToken({
      id: "user-1",
      role: "admin",
      iat: 1_700_000_000,
      exp: 1_700_000_600,
    });

    expect(decodeToken(token)).toEqual({
      id: "user-1",
      role: "admin",
      iat: 1_700_000_000,
      exp: 1_700_000_600,
    });
  });
});

describe("isTokenExpired / getTokenExpiry", () => {
  it("reads exp in seconds", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00.000Z"));

    const expSeconds = Math.floor(Date.now() / 1000) + 120;
    const token = makeFixtureToken({
      id: "user-1",
      role: "admin",
      iat: expSeconds - 60,
      exp: expSeconds,
    });

    expect(isTokenExpired(token)).toBe(false);
    expect(getTokenExpiry(token)?.toISOString()).toBe(
      new Date(expSeconds * 1000).toISOString(),
    );

    vi.setSystemTime(new Date((expSeconds + 1) * 1000));
    expect(isTokenExpired(token)).toBe(true);
  });
});

describe("getTimeUntilExpiry", () => {
  it("returns Закінчився for zero and negative remainder", () => {
    vi.useFakeTimers();
    const nowSeconds = Math.floor(
      new Date("2024-01-01T00:00:00.000Z").getTime() / 1000,
    );
    vi.setSystemTime(new Date(nowSeconds * 1000));

    const expired = makeFixtureToken({
      id: "user-1",
      role: "admin",
      iat: nowSeconds - 10,
      exp: nowSeconds,
    });
    expect(getTimeUntilExpiry(expired)).toBe("Закінчився");

    const past = makeFixtureToken({
      id: "user-1",
      role: "admin",
      iat: nowSeconds - 20,
      exp: nowSeconds - 1,
    });
    expect(getTimeUntilExpiry(past)).toBe("Закінчився");
  });

  it("formats day / days, hour / hours, minute / minutes, and under a minute", () => {
    vi.useFakeTimers();
    const nowSeconds = Math.floor(
      new Date("2024-01-01T00:00:00.000Z").getTime() / 1000,
    );
    vi.setSystemTime(new Date(nowSeconds * 1000));

    const withDays = makeFixtureToken({
      id: "user-1",
      role: "admin",
      iat: nowSeconds,
      exp: nowSeconds + 60 * 60 * 24 * 2 + 10,
    });
    expect(getTimeUntilExpiry(withDays)).toBe("2 днів");

    const withOneDay = makeFixtureToken({
      id: "user-1",
      role: "admin",
      iat: nowSeconds,
      exp: nowSeconds + 60 * 60 * 24 + 10,
    });
    expect(getTimeUntilExpiry(withOneDay)).toBe("1 день");

    const withHours = makeFixtureToken({
      id: "user-1",
      role: "admin",
      iat: nowSeconds,
      exp: nowSeconds + 60 * 60 * 3 + 10,
    });
    expect(getTimeUntilExpiry(withHours)).toBe("3 годин");

    const withOneHour = makeFixtureToken({
      id: "user-1",
      role: "admin",
      iat: nowSeconds,
      exp: nowSeconds + 60 * 60 + 10,
    });
    expect(getTimeUntilExpiry(withOneHour)).toBe("1 година");

    const withMinutes = makeFixtureToken({
      id: "user-1",
      role: "admin",
      iat: nowSeconds,
      exp: nowSeconds + 60 * 5 + 10,
    });
    expect(getTimeUntilExpiry(withMinutes)).toBe("5 хвилин");

    const withOneMinute = makeFixtureToken({
      id: "user-1",
      role: "admin",
      iat: nowSeconds,
      exp: nowSeconds + 60 + 10,
    });
    expect(getTimeUntilExpiry(withOneMinute)).toBe("1 хвилина");

    const underMinute = makeFixtureToken({
      id: "user-1",
      role: "admin",
      iat: nowSeconds,
      exp: nowSeconds + 30,
    });
    expect(getTimeUntilExpiry(underMinute)).toBe("Менше хвилини");
  });
});
