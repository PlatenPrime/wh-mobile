import { ConfirmDeleteDialog } from "@/components/shared/dialog/confirm-delete-dialog";
import type { ZoneDto } from "@/modules/zones/api/types/dto";

interface DeleteZoneDialogViewProps {
  zone: ZoneDto;
  visible: boolean;
  onClose: () => void;
  onDelete: () => Promise<void>;
  isDeleting: boolean;
}

export function DeleteZoneDialogView({
  zone,
  visible,
  onClose,
  onDelete,
  isDeleting,
}: DeleteZoneDialogViewProps) {
  return (
    <ConfirmDeleteDialog
      visible={visible}
      onClose={onClose}
      onConfirm={onDelete}
      isDeleting={isDeleting}
      title={`Видалити зону "${zone.title}"?`}
      description={`Ви впевнені, що хочете видалити зону "${zone.title}"? Цю дію неможливо скасувати.`}
    />
  );
}
