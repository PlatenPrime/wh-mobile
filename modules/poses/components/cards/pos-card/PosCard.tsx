import { sklads, type ISklads } from "@/constants/sklad";
import type { IPos } from "@/modules/poses/api/types";
import { DeletePosDialog } from "@/modules/poses/components/dialogs/delete-pos-dialog/DeletePosDialog";
import { PosCardMenu } from "@/modules/poses/components/menus/pos-card-menu/PosCardMenu";
import { useState } from "react";
import { PosCardView } from "./PosCardView";

interface PosCardProps {
  pos: IPos;
  onSuccess?: () => void;
}

export function PosCard({ pos, onSuccess }: PosCardProps) {
  const skladName = sklads[pos.sklad as keyof ISklads] || pos.sklad;
  const [isRemoveEmptyOpen, setIsRemoveEmptyOpen] = useState(false);

  const handleRemoveEmptySuccess = () => {
    setIsRemoveEmptyOpen(false);
    onSuccess?.();
  };

  return (
    <>
      <PosCardView
        pos={pos}
        skladName={skladName}
        menu={<PosCardMenu pos={pos} onSuccess={onSuccess} />}
        onRemoveEmpty={() => setIsRemoveEmptyOpen(true)}
      />

      <DeletePosDialog
        pos={pos}
        open={isRemoveEmptyOpen}
        onOpenChange={setIsRemoveEmptyOpen}
        onSuccess={handleRemoveEmptySuccess}
        emptyPos
      />
    </>
  );
}
