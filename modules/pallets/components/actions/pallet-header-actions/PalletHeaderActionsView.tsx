import type { IPallet } from "@/modules/pallets/api/types";
import { MovePalletPosesDialog } from "@/modules/pallets/components/dialogs/move-pallet-poses-dialog/MovePalletPosesDialog";

interface PalletHeaderActionsViewProps {
  pallet: IPallet;
  moveDialogOpen: boolean;
  onMoveDialogOpenChange: (open: boolean) => void;
}

export function PalletHeaderActionsView({
  pallet,
  moveDialogOpen,
  onMoveDialogOpenChange,
}: PalletHeaderActionsViewProps) {
  return (
    <MovePalletPosesDialog
      pallet={pallet}
      open={moveDialogOpen}
      onOpenChange={onMoveDialogOpenChange}
    />
  );
}
