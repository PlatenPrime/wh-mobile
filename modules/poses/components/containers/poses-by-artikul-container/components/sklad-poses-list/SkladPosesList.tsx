import type { IPos, WarehouseData } from "@/modules/poses/api/types";
import { SkladPosesListView } from "./SkladPosesListView";
import type { ReactNode } from "react";

interface SkladPosesListProps {
  skladData: WarehouseData;
  title: string;
  renderPos: (
    pos: IPos,
    additionalProps?: Record<string, unknown>,
  ) => ReactNode;
  additionalProps?: Record<string, unknown>;
}

export function SkladPosesList({
  skladData,
  title,
  renderPos,
  additionalProps,
}: SkladPosesListProps) {
  return (
    <SkladPosesListView
      skladData={skladData}
      title={title}
      renderPos={renderPos}
      additionalProps={additionalProps}
    />
  );
}
