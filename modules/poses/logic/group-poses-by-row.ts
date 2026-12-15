import type { IPos } from "@/modules/poses/api/types";

const EMPTY_ROW_TITLE = "Без ряду";

export type PosesByRowGroup = {
  rowTitle: string;
  poses: IPos[];
};

/** Groups warehouse poses by rowTitle; empty titles go to «Без ряду». */
export function groupPosesByRow(poses: IPos[]): PosesByRowGroup[] {
  const groups = new Map<string, IPos[]>();

  for (const pos of poses) {
    const rowTitle = pos.rowTitle?.trim() || EMPTY_ROW_TITLE;
    const existing = groups.get(rowTitle);
    if (existing) {
      existing.push(pos);
    } else {
      groups.set(rowTitle, [pos]);
    }
  }

  return Array.from(groups.entries())
    .map(([rowTitle, rowPoses]) => ({ rowTitle, poses: rowPoses }))
    .sort((a, b) => {
      if (a.rowTitle === EMPTY_ROW_TITLE) return 1;
      if (b.rowTitle === EMPTY_ROW_TITLE) return -1;
      return a.rowTitle.localeCompare(b.rowTitle, "uk");
    });
}
