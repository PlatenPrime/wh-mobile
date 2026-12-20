import type { HeaderAction } from "@/components/layout/header";
import { useRegisterHeaderActions } from "@/components/layout/header";
import { RoleType } from "@/constants/roles";
import { useShareAppLink } from "@/hooks/use-share-app-link";
import type { IPallet } from "@/modules/pallets/api/types";
import { PalletHeaderActionsView } from "@/modules/pallets/components/actions/pallet-header-actions/PalletHeaderActionsView";
import { useClearPalletDialog } from "@/modules/pallets/components/dialogs/clear-pallet-dialog/useClearPalletDialog";
import { useDeletePalletDialog } from "@/modules/pallets/components/dialogs/delete-pallet-dialog/useDeletePalletDialog";
import { useDeletePalletEmptyPosesDialog } from "@/modules/pallets/components/dialogs/delete-pallet-empty-poses-dialog/useDeletePalletEmptyPosesDialog";
import { createPalletDeepLink } from "@/utils/app-deep-link";
import { useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";

interface PalletHeaderActionsProps {
  pallet: IPallet;
}

export function PalletHeaderActions({ pallet }: PalletHeaderActionsProps) {
  const router = useRouter();
  const shareAppLink = useShareAppLink();
  const [moveDialogOpen, setMoveDialogOpen] = useState(false);

  const openMoveDialog = useCallback(() => {
    setMoveDialogOpen(true);
  }, []);

  const sharePalletLink = useCallback(() => {
    void shareAppLink(createPalletDeepLink(pallet._id));
  }, [pallet._id, shareAppLink]);

  const handleDeleteSuccess = useCallback(() => {
    router.back();
  }, [router]);

  const { handleClear } = useClearPalletDialog({ pallet });
  const { handleDelete: handleDeleteEmptyPoses } =
    useDeletePalletEmptyPosesDialog({ pallet });
  const { handleDelete } = useDeletePalletDialog({
    pallet,
    onSuccess: handleDeleteSuccess,
  });

  const headerActions = useMemo<HeaderAction[]>(
    () => [
      {
        id: "move-pallet-poses",
        label: "Перемістити позиції",
        icon: "swap-horiz",
        iconColor: "purple",
        textColor: "purple",
        variant: "default",
        minRole: RoleType.EDITOR,
        onClick: openMoveDialog,
      },
      {
        id: "delete-empty-poses",
        label: "Очистити порожні",
        icon: "delete-outline",
        iconColor: "red",
        textColor: "red",
        variant: "destructive",
        minRole: RoleType.EDITOR,
        confirmation: {
          title: `Очистити порожні позиції палети "${pallet.title}"?`,
          message: `Ви впевнені, що хочете очистити порожні позиції палети "${pallet.title}"? Цю дію неможливо скасувати.`,
          confirmLabel: "Очистити порожні",
        },
        onClick: handleDeleteEmptyPoses,
      },
      {
        id: "clear-pallet",
        label: "Видалити позиції",
        icon: "delete-sweep",
        iconColor: "rose",
        textColor: "rose",
        variant: "super-destructive",
        minRole: RoleType.EDITOR,
        confirmation: {
          title: `Видалити всі позиції палети "${pallet.title}"?`,
          message: `Ви впевнені, що хочете видалити всі позиції палети "${pallet.title}"? Цю дію неможливо скасувати, вона також призведе до видалення всіх пов'язаних позицій.`,
          confirmLabel: "Видалити",
        },
        onClick: handleClear,
      },
      {
        id: "delete-pallet",
        label: "Видалити палету",
        icon: "delete",
        iconColor: "red",
        textColor: "red",
        variant: "super-destructive",
        minRole: RoleType.PRIME,
        confirmation: {
          title: `Видалити палету "${pallet.title}"?`,
          message: `Ви впевнені, що хочете видалити палету "${pallet.title}"? Цю дію неможливо скасувати, вона також призведе до видалення всіх пов'язаних позицій.`,
          confirmLabel: "Видалити",
        },
        onClick: handleDelete,
      },
      {
        id: "share-pallet-link",
        label: "Поділитися посиланням",
        icon: "share",
        variant: "default",
        placement: "end",
        minRole: RoleType.USER,
        onClick: sharePalletLink,
      },
    ],
    [
      handleClear,
      handleDelete,
      handleDeleteEmptyPoses,
      openMoveDialog,
      pallet.title,
      sharePalletLink,
    ],
  );

  useRegisterHeaderActions(headerActions);

  return (
    <PalletHeaderActionsView
      pallet={pallet}
      moveDialogOpen={moveDialogOpen}
      onMoveDialogOpenChange={setMoveDialogOpen}
    />
  );
}
