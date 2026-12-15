import { ConfirmDeleteDialog } from "@/components/shared/dialog/confirm-delete-dialog";

interface DeleteAskDialogViewProps {
  artikul: string;
  isDeleting: boolean;
  onDelete: () => Promise<void>;
  onCancel: () => void;
  visible: boolean;
}

export function DeleteAskDialogView({
  artikul,
  isDeleting,
  onDelete,
  onCancel,
  visible,
}: DeleteAskDialogViewProps) {
  return (
    <ConfirmDeleteDialog
      visible={visible}
      onClose={onCancel}
      onConfirm={onDelete}
      isDeleting={isDeleting}
      title={`Видалити запит ${artikul}?`}
      description={`Ви впевнені, що хочете видалити запит ${artikul}? Цю дію неможливо скасувати.`}
    />
  );
}
