import { ConfirmDeleteDialog } from "@/components/shared/dialog/confirm-delete-dialog";
import type { IPallet } from "@/modules/pallets/api/types";

interface DeletePalletDialogViewProps {
  pallet: IPallet;
  visible: boolean;
  onClose: () => void;
  onDelete: () => Promise<void>;
  isDeleting: boolean;
}

export function DeletePalletDialogView({
  pallet,
  visible,
  onClose,
  onDelete,
  isDeleting,
}: DeletePalletDialogViewProps) {
  return (
    <ConfirmDeleteDialog
      visible={visible}
      onClose={onClose}
      onConfirm={onDelete}
      isDeleting={isDeleting}
      title={`Видалити палету "${pallet.title}"?`}
      description={`Ви впевнені, що хочете видалити палету "${pallet.title}"? Цю дію неможливо скасувати, вона також призведе до видалення всіх пов'язаних позицій.`}
    />
  );
}
