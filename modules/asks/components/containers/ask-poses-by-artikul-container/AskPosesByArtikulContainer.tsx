import type { IPos } from "@/modules/poses/api/types";
import { PosesByArtikulContainer as CommonPosesByArtikulContainer } from "@/modules/poses/components/containers/poses-by-artikul-container/PosesByArtikulContainer";
import { AskPos } from "./components/ask-pos/AskPos";

interface AskPosesByArtikulContainerProps {
  artikul: string;
  askId: string;
}

export function AskPosesByArtikulContainer({
  artikul,
  askId,
}: AskPosesByArtikulContainerProps) {
  return (
    <CommonPosesByArtikulContainer
      artikul={artikul}
      renderPos={(pos: IPos) => <AskPos pos={pos} askId={askId} />}
    />
  );
}
