import type { HeaderAction } from "@/components/layout/header";
import { useRegisterHeaderActions } from "@/components/layout/header";
import { RoleType } from "@/constants/roles";
import { useShareAppLink } from "@/hooks/use-share-app-link";
import type { AskDto } from "@/modules/asks/api/types/dto";
import { AskHeaderActionsView } from "@/modules/asks/components/actions/ask-header-actions/AskHeaderActionsView";
import { useDeleteAskDialog } from "@/modules/asks/components/dialogs/delete-ask-dialog/useDeleteAskDialog";
import { createAskDeepLink } from "@/utils/app-deep-link";
import { useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";

interface AskHeaderActionsProps {
  askData: AskDto;
}

export function AskHeaderActions({ askData }: AskHeaderActionsProps) {
  const router = useRouter();
  const shareAppLink = useShareAppLink();
  const [completeDialogOpen, setCompleteDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);

  const openCompleteDialog = useCallback(() => {
    setCompleteDialogOpen(true);
  }, []);

  const openRejectDialog = useCallback(() => {
    setRejectDialogOpen(true);
  }, []);

  const shareAskLink = useCallback(() => {
    void shareAppLink(createAskDeepLink(askData._id));
  }, [askData._id, shareAppLink]);

  const onCompleteSuccess = useCallback(() => {
    setCompleteDialogOpen(false);
  }, []);

  const onRejectSuccess = useCallback(() => {
    setRejectDialogOpen(false);
  }, []);

  const onDeleteSuccess = useCallback(() => {
    router.back();
  }, [router]);

  const { handleDelete } = useDeleteAskDialog({
    askId: askData._id,
    onSuccess: onDeleteSuccess,
  });

  const headerActions = useMemo<HeaderAction[]>(
    () => [
      {
        id: "complete-ask",
        label: "Виконати запит",
        icon: "check-circle",
        iconColor: "emerald",
        textColor: "emerald",
        variant: "default",
        minRole: RoleType.EDITOR,
        onClick: openCompleteDialog,
      },
      {
        id: "reject-ask",
        label: "Відмовити на запит",
        icon: "cancel",
        iconColor: "rose",
        textColor: "rose",
        variant: "destructive",
        minRole: RoleType.EDITOR,
        onClick: openRejectDialog,
      },
      {
        id: "delete-ask",
        label: "Видалити запит",
        icon: "delete",
        iconColor: "red",
        textColor: "red",
        variant: "destructive",
        minRole: RoleType.EDITOR,
        confirmation: {
          title: `Видалити запит ${askData.artikul}?`,
          message: `Ви впевнені, що хочете видалити запит ${askData.artikul}? Цю дію неможливо скасувати.`,
          confirmLabel: "Видалити",
        },
        onClick: handleDelete,
      },
      {
        id: "share-ask-link",
        label: "Поділитися посиланням",
        icon: "share",
        variant: "default",
        placement: "end",
        minRole: RoleType.USER,
        onClick: shareAskLink,
      },
    ],
    [
      askData.artikul,
      handleDelete,
      openCompleteDialog,
      openRejectDialog,
      shareAskLink,
    ],
  );

  useRegisterHeaderActions(headerActions);

  return (
    <AskHeaderActionsView
      askId={askData._id}
      artikul={askData.artikul}
      completeDialogOpen={completeDialogOpen}
      onCompleteDialogOpenChange={setCompleteDialogOpen}
      rejectDialogOpen={rejectDialogOpen}
      onRejectDialogOpenChange={setRejectDialogOpen}
      onCompleteSuccess={onCompleteSuccess}
      onRejectSuccess={onRejectSuccess}
    />
  );
}
