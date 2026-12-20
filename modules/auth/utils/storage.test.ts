import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { User } from "@/modules/auth/api/types";

const secureStoreState = vi.hoisted(() => ({
  isAvailable: true,
  values: new Map<string, string>(),
}));

const webStore = vi.hoisted(() => new Map<string, string>());

vi.mock("expo-secure-store", () => ({
  isAvailableAsync: vi.fn(async () => secureStoreState.isAvailable),
  getItemAsync: vi.fn(
    async (key: string) => secureStoreState.values.get(key) ?? null,
  ),
  setItemAsync: vi.fn(async (key: string, value: string) => {
    secureStoreState.values.set(key, value);
  }),
  deleteItemAsync: vi.fn(async (key: string) => {
    secureStoreState.values.delete(key);
  }),
}));

const fixtureUser: User = {
  _id: "user-1",
  username: "marchenko",
  fullname: "Marchenko",
  role: "ADMIN",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

function stubWebStorage(): void {
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => webStore.get(key) ?? null,
    setItem: (key: string, value: string) => {
      webStore.set(key, value);
    },
    removeItem: (key: string) => {
      webStore.delete(key);
    },
  });
}

async function loadStorage() {
  return import("./storage");
}

describe("auth storage", () => {
  beforeEach(async () => {
    secureStoreState.isAvailable = true;
    secureStoreState.values.clear();
    webStore.clear();
    stubWebStorage();
    vi.resetModules();
    const storage = await loadStorage();
    await storage.clear();
  });

  afterEach(async () => {
    const storage = await loadStorage();
    await storage.clear();
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("keeps the token in memory for later API reads", async () => {
    const storage = await loadStorage();
    await storage.setItem("auth_token", "token-1");

    expect(await storage.getItem("auth_token")).toBe("token-1");
    expect(secureStoreState.values.get("auth_token")).toBe("token-1");
  });

  it("serializes the user object", async () => {
    const storage = await loadStorage();
    await storage.setItem("auth_user", fixtureUser);

    expect(await storage.getItem("auth_user")).toEqual(fixtureUser);
  });

  it("reads a persisted native session after a reload", async () => {
    const storage = await loadStorage();
    await storage.setItem("auth_token", "token-2");

    vi.resetModules();
    const reloaded = await loadStorage();

    expect(await reloaded.getItem("auth_token")).toBe("token-2");
  });

  it("falls back to localStorage when SecureStore is unavailable", async () => {
    secureStoreState.isAvailable = false;
    const storage = await loadStorage();

    await storage.setItem("auth_token", "web-token");
    await storage.setItem("auth_user", fixtureUser);

    expect(webStore.get("auth_token")).toBe("web-token");
    expect(webStore.get("auth_user")).toBe(JSON.stringify(fixtureUser));
    expect(secureStoreState.values.size).toBe(0);

    vi.resetModules();
    const reloaded = await loadStorage();

    expect(await reloaded.getItem("auth_token")).toBe("web-token");
    expect(await reloaded.getItem("auth_user")).toEqual(fixtureUser);
  });

  it("clears both memory and web storage", async () => {
    secureStoreState.isAvailable = false;
    const storage = await loadStorage();
    await storage.setItem("auth_token", "web-token");

    await storage.removeItem("auth_token");

    expect(await storage.getItem("auth_token")).toBeNull();
    expect(webStore.has("auth_token")).toBe(false);
  });
});
