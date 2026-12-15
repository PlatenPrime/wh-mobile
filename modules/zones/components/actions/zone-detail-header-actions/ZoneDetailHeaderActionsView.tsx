import type { ZoneDto } from "@/modules/zones/api/types/dto";
import { UpdateZoneDialog } from "@/modules/zones/components/dialogs/update-zone-dialog/UpdateZoneDialog";

interface ZoneDetailHeaderActionsViewProps {
  zone: ZoneDto;
  updateDialogOpen: boolean;
  onUpdateDialogOpenChange: (open: boolean) => void;
}

export function ZoneDetailHeaderActionsView({
  zone,
  updateDialogOpen,
  onUpdateDialogOpenChange,
}: ZoneDetailHeaderActionsViewProps) {
  return (
    <UpdateZoneDialog
      zone={zone}
      open={updateDialogOpen}
      onOpenChange={onUpdateDialogOpenChange}
    />
  );
}
