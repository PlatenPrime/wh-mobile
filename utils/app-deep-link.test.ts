import { beforeEach, describe, expect, it, vi } from "vitest";
import * as Linking from "expo-linking";
import {
  createArtDeepLink,
  createAskDeepLink,
  createPalletDeepLink,
} from "./app-deep-link";

vi.mock("expo-linking", () => ({
  createURL: vi.fn((path: string) => `whmobile://${path.replace(/^\//, "")}`),
}));

describe("app-deep-link", () => {
  beforeEach(() => {
    vi.mocked(Linking.createURL).mockClear();
  });

  it("builds art deep link with encoded artikul", () => {
    expect(createArtDeepLink("1234-5678")).toBe("whmobile://arts/1234-5678");
    expect(Linking.createURL).toHaveBeenCalledWith("/arts/1234-5678");

    expect(createArtDeepLink("a/b")).toBe("whmobile://arts/a%2Fb");
    expect(Linking.createURL).toHaveBeenCalledWith("/arts/a%2Fb");
  });

  it("builds pallet deep link", () => {
    expect(createPalletDeepLink("pallet-id-1")).toBe(
      "whmobile://warehouse/pallets/pallet-id-1",
    );
    expect(Linking.createURL).toHaveBeenCalledWith(
      "/warehouse/pallets/pallet-id-1",
    );
  });

  it("builds ask deep link", () => {
    expect(createAskDeepLink("ask-id-1")).toBe(
      "whmobile://refiling/asks/ask-id-1",
    );
    expect(Linking.createURL).toHaveBeenCalledWith("/refiling/asks/ask-id-1");
  });
});
