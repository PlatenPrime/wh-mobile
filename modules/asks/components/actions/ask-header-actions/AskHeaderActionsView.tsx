import { CompleteAskDialog } from "@/modules/asks/components/dialogs/complete-ask-dialog/CompleteAskDialog";
import { RejectAskDialog } from "@/modules/asks/components/dialogs/reject-ask-dialog/RejectAskDialog";

interface AskHeaderActionsViewProps {
  askId: string;
  artikul: string;
  completeDialogOpen: boolean;
  onCompleteDialogOpenChange: (open: boolean) => void;
  rejectDialogOpen: boolean;
  onRejectDialogOpenChange: (open: boolean) => void;
  onCompleteSuccess: () => void;
  onRejectSuccess: () => void;
}

export function AskHeaderActionsView({
  askId,
  artikul,
  completeDialogOpen,
  onCompleteDialogOpenChange,
  rejectDialogOpen,
  onRejectDialogOpenChange,
  onCompleteSuccess,
  onRejectSuccess,
}: AskHeaderActionsViewProps) {
  return (
    <>
      <CompleteAskDialog
        askId={askId}
        artikul={artikul}
        open={completeDialogOpen}
        onOpenChange={onCompleteDialogOpenChange}
        onSuccess={onCompleteSuccess}
      />
      <RejectAskDialog
        askId={askId}
        artikul={artikul}
        open={rejectDialogOpen}
        onOpenChange={onRejectDialogOpenChange}
        onSuccess={onRejectSuccess}
      />
    </>
  );
}
