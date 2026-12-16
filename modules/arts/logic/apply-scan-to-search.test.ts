import { describe, expect, it, vi } from "vitest";
import { applyScanToSearch } from "./apply-scan-to-search";

describe("applyScanToSearch", () => {
  it("normalizes and writes into the same onSearchChange as manual input", () => {
    const onSearchChange = vi.fn();

    expect(applyScanToSearch("  4600 1234\n5678  ", onSearchChange)).toBe(true);
    expect(onSearchChange).toHaveBeenCalledTimes(1);
    expect(onSearchChange).toHaveBeenCalledWith("460012345678");
  });

  it("preserves hyphenated artikul shape", () => {
    const onSearchChange = vi.fn();

    expect(applyScanToSearch("1234-5678", onSearchChange)).toBe(true);
    expect(onSearchChange).toHaveBeenCalledWith("1234-5678");
  });

  it("does not call onSearchChange for empty or whitespace-only scan", () => {
    const onSearchChange = vi.fn();

    expect(applyScanToSearch("", onSearchChange)).toBe(false);
    expect(applyScanToSearch(" \n\t ", onSearchChange)).toBe(false);
    expect(onSearchChange).not.toHaveBeenCalled();
  });
});
