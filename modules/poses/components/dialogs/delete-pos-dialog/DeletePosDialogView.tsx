import { DialogActions } from "@/components/shared/dialog/dialog-actions/DialogActions";
import { DialogDescription } from "@/components/shared/dialog/dialog-description/DialogDescription";
import { FormDialog } from "@/components/shared/dialog/form-dialog";
import type { IPos } from "@/modules/poses/api/types";

interface DeletePosDialogViewProps {
  pos: IPos;
  visible: boolean;
  onClose: () => void;
  onDelete: () => Promise<void>;
  isDeleting: boolean;
  emptyPos?: boolean;
}

export function DeletePosDialogView({
  pos,
  visible,
  onClose,
  onDelete,
  isDeleting,
  emptyPos = false,
}: DeletePosDialogViewProps) {
  const title = emptyPos
    ? `Прибрати порожню позицію "${pos.artikul}"?`
    : `Видалити позицію "${pos.artikul}"?`;
  const description = emptyPos
    ? `Позиція "${pos.artikul}" порожня (0 коробок і 0 шт). Прибрати її з палети?`
    : `Ви впевнені, що хочете видалити позицію "${pos.artikul}"? Цю дію неможливо скасувати.`;
  const submitText = emptyPos ? "Прибрати" : "Видалити";

  return (
    <FormDialog
      visible={visible}
      onClose={onClose}
      title={title}
      footer={
        <DialogActions
          onCancel={onClose}
          onSubmit={onDelete}
          cancelText="Скасувати"
          submitText={submitText}
          isSubmitting={isDeleting}
          variant="destructive"
        />
      }
    >
      <DialogDescription>{description}</DialogDescription>
    </FormDialog>
  );
}
