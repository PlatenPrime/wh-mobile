import { ConfirmDeleteDialog } from "@/components/shared/dialog/confirm-delete-dialog";
import type { RowDto } from "@/modules/rows/api/types/dto";

interface DeleteRowDialogViewProps {
  row: RowDto;
  visible: boolean;
  onClose: () => void;
  onDelete: () => Promise<void>;
  isDeleting: boolean;
}

export function DeleteRowDialogView({
  row,
  visible,
  onClose,
  onDelete,
  isDeleting,
}: DeleteRowDialogViewProps) {
  return (
    <ConfirmDeleteDialog
      visible={visible}
      onClose={onClose}
      onConfirm={onDelete}
      isDeleting={isDeleting}
      title={`Видалити ряд "${row.title}"?`}
      description={`Ви впевнені, що хочете видалити ряд "${row.title}"? Цю дію неможливо скасувати, вона також призведе до видалення всіх пов'язаних палет та позицій.`}
    />
  );
}
