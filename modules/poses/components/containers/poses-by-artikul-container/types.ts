import type {
  GetPosesByArtikulResponse,
  IPos,
} from "@/modules/poses/api/types";
import type { ReactNode } from "react";

export interface PosesByArtikulContainerProps {
  artikul: string;
  renderPos: (
    pos: IPos,
    additionalProps?: Record<string, unknown>,
  ) => ReactNode;
  additionalProps?: Record<string, unknown>;
}

export interface PosesByArtikulContainerViewProps {
  data: GetPosesByArtikulResponse;
  renderPos: (
    pos: IPos,
    additionalProps?: Record<string, unknown>,
  ) => ReactNode;
  additionalProps?: Record<string, unknown>;
}
