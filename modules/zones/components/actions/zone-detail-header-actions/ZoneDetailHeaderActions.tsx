import type { HeaderAction } from "@/components/layout/header";
import { useRegisterHeaderActions } from "@/components/layout/header";
import { RoleType } from "@/constants/roles";
import type { ZoneDto } from "@/modules/zones/api/types/dto";
import { ZoneDetailHeaderActionsView } from "@/modules/zones/components/actions/zone-detail-header-actions/ZoneDetailHeaderActionsView";
import { useDeleteZoneDialog } from "@/modules/zones/components/dialogs/delete-zone-dialog/useDeleteZoneDialog";
import { useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";

interface ZoneDetailHeaderActionsProps {
  zone: ZoneDto;
}

export function ZoneDetailHeaderActions({
  zone,
}: ZoneDetailHeaderActionsProps) {
  const router = useRouter();
  const [updateDialogOpen, setUpdateDialogOpen] = useState(false);

  const openUpdateDialog = useCallback(() => {
    setUpdateDialogOpen(true);
  }, []);

  const handleDeleteSuccess = useCallback(() => {
    router.back();
  }, [router]);

  const { handleDelete } = useDeleteZoneDialog({
    zone,
    onSuccess: handleDeleteSuccess,
  });

  const headerActions = useMemo<HeaderAction[]>(
    () => [
      {
        id: "edit-zone",
        label: "Редагувати зону",
        icon: "edit",
        iconColor: "blue",
        textColor: "blue",
        variant: "default",
        minRole: RoleType.ADMIN,
        onClick: openUpdateDialog,
      },
      {
        id: "delete-zone",
        label: "Видалити зону",
        icon: "delete",
        iconColor: "red",
        textColor: "red",
        variant: "destructive",
        minRole: RoleType.PRIME,
        confirmation: {
          title: `Видалити зону "${zone.title}"?`,
          message: `Ви впевнені, що хочете видалити зону "${zone.title}"? Цю дію неможливо скасувати.`,
          confirmLabel: "Видалити",
        },
        onClick: handleDelete,
      },
    ],
    [handleDelete, openUpdateDialog, zone.title],
  );

  useRegisterHeaderActions(headerActions);

  return (
    <ZoneDetailHeaderActionsView
      zone={zone}
      updateDialogOpen={updateDialogOpen}
      onUpdateDialogOpenChange={setUpdateDialogOpen}
    />
  );
}
