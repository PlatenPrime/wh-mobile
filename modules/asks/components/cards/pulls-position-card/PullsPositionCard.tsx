import type { IPositionForPullsPage } from "@/modules/asks/api/types/dto";
import type { IPos } from "@/modules/poses/api/types";
import { useCallback, useMemo, useState } from "react";
import { PullsPositionCardView } from "./PullsPositionCardView";

interface PullsPositionCardProps {
  position: IPositionForPullsPage;
}

export function PullsPositionCard({ position }: PullsPositionCardProps) {
  const [open, setOpen] = useState(false);

  const pos: IPos = useMemo(
    () => ({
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
    }),
    [position],
  );

  const handleOpen = useCallback(() => {
    setOpen(true);
  }, []);

  const handleSuccess = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <PullsPositionCardView
      position={position}
      pos={pos}
      open={open}
      setOpen={setOpen}
      onOpen={handleOpen}
      onSuccess={handleSuccess}
    />
  );
}
