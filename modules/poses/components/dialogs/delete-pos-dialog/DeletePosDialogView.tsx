import { ConfirmDeleteDialog } from "@/components/shared/dialog/confirm-delete-dialog";
import type { IPos } from "@/modules/poses/api/types";

interface DeletePosDialogViewProps {
  pos: IPos;
  visible: boolean;
  onClose: () => void;
  onDelete: () => Promise<void>;
  isDeleting: boolean;
}

export function DeletePosDialogView({
  pos,
  visible,
  onClose,
  onDelete,
  isDeleting,
}: DeletePosDialogViewProps) {
  return (
    <ConfirmDeleteDialog
      visible={visible}
      onClose={onClose}
      onConfirm={onDelete}
      isDeleting={isDeleting}
      title={`Видалити позицію "${pos.artikul}"?`}
      description={`Ви впевнені, що хочете видалити позицію "${pos.artikul}"? Цю дію неможливо скасувати.`}
      submitText="Видалити"
    />
  );
}
