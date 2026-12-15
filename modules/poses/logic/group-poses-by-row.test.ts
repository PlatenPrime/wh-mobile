import { describe, expect, it } from "vitest";
import type { IPos } from "@/modules/poses/api/types";
import { groupPosesByRow } from "./group-poses-by-row";

function makePos(
  overrides: Partial<IPos> & Pick<IPos, "_id" | "rowTitle">,
): IPos {
  return {
    pallet: "pallet-1",
    row: "row-1",
    palletData: { _id: "pallet-1", title: "P1" },
    rowData: { _id: "row-1", title: overrides.rowTitle || "R1" },
    palletTitle: "P1",
    artikul: "1234-5678",
    quant: 1,
    boxes: 1,
    sklad: "pogrebi",
    comment: "",
    ...overrides,
  };
}

describe("groupPosesByRow", () => {
  it("returns empty array for empty input", () => {
    expect(groupPosesByRow([])).toEqual([]);
  });

  it("groups poses by rowTitle", () => {
    const poses = [
      makePos({ _id: "a", rowTitle: "Ряд 2" }),
      makePos({ _id: "b", rowTitle: "Ряд 1" }),
      makePos({ _id: "c", rowTitle: "Ряд 2" }),
    ];

    const groups = groupPosesByRow(poses);

    expect(groups.map((g) => g.rowTitle)).toEqual(["Ряд 1", "Ряд 2"]);
    expect(groups[0]?.poses.map((p) => p._id)).toEqual(["b"]);
    expect(groups[1]?.poses.map((p) => p._id)).toEqual(["a", "c"]);
  });

  it("puts blank and whitespace rowTitle into Без ряду at the end", () => {
    const poses = [
      makePos({ _id: "empty", rowTitle: "" }),
      makePos({ _id: "named", rowTitle: "А-1" }),
      makePos({ _id: "spaces", rowTitle: "   " }),
    ];

    const groups = groupPosesByRow(poses);

    expect(groups).toHaveLength(2);
    expect(groups[0]?.rowTitle).toBe("А-1");
    expect(groups[1]?.rowTitle).toBe("Без ряду");
    expect(groups[1]?.poses.map((p) => p._id)).toEqual(["empty", "spaces"]);
  });
});
