import type { HeaderAction } from "@/components/layout/header";
import { useRegisterHeaderActions } from "@/components/layout/header";
import { RoleType } from "@/constants/roles";
import { useShareAppLink } from "@/hooks/use-share-app-link";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { ArtHeaderActionsView } from "@/modules/arts/components/actions/art-header-actions/ArtHeaderActionsView";
import { createArtDeepLink } from "@/utils/app-deep-link";
import { useCallback, useMemo, useState } from "react";

interface ArtHeaderActionsProps {
  artData: ArtDto;
}

export function ArtHeaderActions({ artData }: ArtHeaderActionsProps) {
  const shareAppLink = useShareAppLink();
  const [updateLimitDialogOpen, setUpdateLimitDialogOpen] = useState(false);
  const [createAskDialogOpen, setCreateAskDialogOpen] = useState(false);

  const openUpdateLimitDialog = useCallback(() => {
    setUpdateLimitDialogOpen(true);
  }, []);

  const openCreateAskDialog = useCallback(() => {
    setCreateAskDialogOpen(true);
  }, []);

  const shareArtLink = useCallback(() => {
    void shareAppLink(createArtDeepLink(artData.artikul));
  }, [artData.artikul, shareAppLink]);

  const headerActions = useMemo<HeaderAction[]>(
    () => [
      {
        id: "update-art-limit",
        label: "Змінити ліміт",
        icon: "edit",
        iconColor: "blue",
        textColor: "blue",
        variant: "default",
        minRole: RoleType.ADMIN,
        onClick: openUpdateLimitDialog,
      },
      {
        id: "create-ask",
        label: "Створити запит",
        icon: "add",
        iconColor: "emerald",
        textColor: "emerald",
        variant: "default",
        minRole: RoleType.USER,
        onClick: openCreateAskDialog,
      },
      {
        id: "share-art-link",
        label: "Поділитися посиланням",
        icon: "share",
        variant: "default",
        placement: "end",
        minRole: RoleType.USER,
        onClick: shareArtLink,
      },
    ],
    [openCreateAskDialog, openUpdateLimitDialog, shareArtLink],
  );

  useRegisterHeaderActions(headerActions);

  return (
    <ArtHeaderActionsView
      artData={artData}
      updateLimitDialogOpen={updateLimitDialogOpen}
      onUpdateLimitDialogOpenChange={setUpdateLimitDialogOpen}
      createAskDialogOpen={createAskDialogOpen}
      onCreateAskDialogOpenChange={setCreateAskDialogOpen}
    />
  );
}
