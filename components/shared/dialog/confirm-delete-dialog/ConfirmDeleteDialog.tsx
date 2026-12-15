import { DialogActions } from "@/components/shared/dialog/dialog-actions/DialogActions";
import { DialogDescription } from "@/components/shared/dialog/dialog-description/DialogDescription";
import { FormDialog } from "@/components/shared/dialog/form-dialog";

export interface ConfirmDeleteDialogProps {
  visible: boolean;
  title: string;
  description: string;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  isDeleting?: boolean;
  submitText?: string;
  cancelText?: string;
}

export function ConfirmDeleteDialog({
  visible,
  title,
  description,
  onClose,
  onConfirm,
  isDeleting = false,
  submitText = "Видалити",
  cancelText = "Скасувати",
}: ConfirmDeleteDialogProps) {
  return (
    <FormDialog
      visible={visible}
      onClose={onClose}
      title={title}
      footer={
        <DialogActions
          onCancel={onClose}
          onSubmit={onConfirm}
          cancelText={cancelText}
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
