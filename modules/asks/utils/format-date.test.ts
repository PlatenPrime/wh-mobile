import { describe, expect, it } from "vitest";
import {
  addDays,
  formatDate,
  formatDateForAPI,
  formatDateTime,
  subDays,
} from "./format-date";

describe("formatDate", () => {
  it("formats as dd.MM.yyyy with month from 1", () => {
    expect(formatDate(new Date(2024, 0, 5))).toBe("05.01.2024");
  });
});

describe("formatDateTime", () => {
  it("appends HH:mm", () => {
    expect(formatDateTime(new Date(2024, 0, 5, 9, 7))).toBe(
      "05.01.2024 09:07",
    );
  });
});

describe("formatDateForAPI", () => {
  it("formats as yyyy-MM-dd", () => {
    expect(formatDateForAPI(new Date(2024, 0, 5))).toBe("2024-01-05");
  });
});

describe("addDays / subDays", () => {
  it("does not mutate the source Date", () => {
    const source = new Date(2024, 0, 5);
    const added = addDays(source, 2);
    const subtracted = subDays(source, 2);

    expect(source.getTime()).toBe(new Date(2024, 0, 5).getTime());
    expect(formatDate(added)).toBe("07.01.2024");
    expect(formatDate(subtracted)).toBe("03.01.2024");
  });
});

describe("invalid date string", () => {
  it("keeps current Invalid Date formatting behavior", () => {
    const formatted = formatDate("not-a-date");
    expect(formatted).toBe("NaN.NaN.NaN");
  });
});
