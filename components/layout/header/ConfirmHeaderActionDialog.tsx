import { ConfirmDeleteDialog } from "@/components/shared/dialog/confirm-delete-dialog";
import { DialogActions } from "@/components/shared/dialog/dialog-actions/DialogActions";
import { DialogDescription } from "@/components/shared/dialog/dialog-description/DialogDescription";
import { FormDialog } from "@/components/shared/dialog/form-dialog";
import type { HeaderActionVariant } from "./types";

interface ConfirmHeaderActionDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  variant?: HeaderActionVariant;
  isSubmitting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmHeaderActionDialog({
  visible,
  title,
  message,
  confirmLabel = "Підтвердити",
  variant = "default",
  isSubmitting,
  onConfirm,
  onCancel,
}: ConfirmHeaderActionDialogProps) {
  const isDestructive =
    variant === "destructive" || variant === "super-destructive";

  if (isDestructive) {
    return (
      <ConfirmDeleteDialog
        visible={visible}
        title={title}
        description={message}
        submitText={confirmLabel}
        isDeleting={isSubmitting}
        onConfirm={onConfirm}
        onClose={onCancel}
      />
    );
  }

  return (
    <FormDialog
      visible={visible}
      onClose={onCancel}
      title={title}
      footer={
        <DialogActions
          onCancel={onCancel}
          onSubmit={onConfirm}
          cancelText="Скасувати"
          submitText={confirmLabel}
          isSubmitting={isSubmitting}
          variant="confirm"
        />
      }
    >
      <DialogDescription>{message}</DialogDescription>
    </FormDialog>
  );
}
