import { ConfirmDeleteDialog } from "@/components/shared/dialog/confirm-delete-dialog";
import type { IPallet } from "@/modules/pallets/api/types";

interface DeletePalletEmptyPosesDialogViewProps {
  pallet: IPallet;
  visible: boolean;
  onClose: () => void;
  onDelete: () => Promise<void>;
  isDeleting: boolean;
}

export function DeletePalletEmptyPosesDialogView({
  pallet,
  visible,
  onClose,
  onDelete,
  isDeleting,
}: DeletePalletEmptyPosesDialogViewProps) {
  return (
    <ConfirmDeleteDialog
      visible={visible}
      onClose={onClose}
      onConfirm={onDelete}
      isDeleting={isDeleting}
      title={`Очистити порожні позиції палети "${pallet.title}"?`}
      description={`Ви впевнені, що хочете очистити порожні позиції палети "${pallet.title}"? Цю дію неможливо скасувати.`}
      submitText="Очистити порожні"
    />
  );
}
