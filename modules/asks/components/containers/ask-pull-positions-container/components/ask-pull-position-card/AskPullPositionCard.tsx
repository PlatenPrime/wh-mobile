import type { IPositionForPull } from "@/modules/asks/api/types/dto";
import { AskPos } from "@/modules/asks/components/containers/ask-poses-by-artikul-container/components/ask-pos/AskPos";
import type { IPos } from "@/modules/poses/api/types";
import { AskPullPositionCardView } from "./AskPullPositionCardView";

interface AskPullPositionCardProps {
  position: IPositionForPull;
  askId: string;
}

export function AskPullPositionCard({
  position,
  askId,
}: AskPullPositionCardProps) {
  const pos: IPos = {
    _id: position._id,
    pallet: position.pallet,
    row: position.row,
    palletData: {
      _id: position.palletData._id,
      title: position.palletData.title,
      sector: position.palletData.sector,
    },
    rowData: position.rowData,
    palletTitle: position.palletTitle,
    rowTitle: position.rowTitle,
    artikul: position.artikul,
    nameukr: position.nameukr,
    quant: position.quant,
    boxes: position.boxes,
    date: position.date,
    sklad: position.sklad,
    createdAt: position.createdAt,
    updatedAt: position.updatedAt,
    comment: position.comment,
    limit: position.limit,
  };

  return (
    <AskPullPositionCardView
      artZone={position.artZone}
      plannedQuant={position.plannedQuant}
    >
      <AskPos
        pos={pos}
        askId={askId}
        initialRemovedQuant={position.plannedQuant ?? undefined}
      />
    </AskPullPositionCardView>
  );
}
