import { useState } from "react";
import type { IPos } from "@/modules/poses/api/types";
import { AskPosEditDialogView } from "./AskPosEditDialogView";

interface AskPosEditDialogProps {
  pos: IPos;
  askId: string;
  trigger?: React.ReactNode;
  open?: boolean;
  setOpen?: (open: boolean) => void;
  onSuccess?: () => void;
  initialRemovedQuant?: number;
}

export function AskPosEditDialog({
  pos,
  askId,
  trigger,
  open: externalOpen,
  setOpen: externalSetOpen,
  onSuccess,
  initialRemovedQuant,
}: AskPosEditDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = externalOpen !== undefined ? externalOpen : internalOpen;
  const setOpen = externalSetOpen || setInternalOpen;

  const handleSuccess = () => {
    setOpen(false);
    onSuccess?.();
  };

  const handleCancel = () => {
    setOpen(false);
  };

  return (
    <AskPosEditDialogView
      open={open}
      setOpen={setOpen}
      pos={pos}
      askId={askId}
      trigger={trigger}
      onSuccess={handleSuccess}
      onCancel={handleCancel}
      initialRemovedQuant={initialRemovedQuant}
    />
  );
}
