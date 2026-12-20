import { ThemedBox } from "@/components/themed";
import type { PalletShortDto } from "@/modules/pallets/api/types";
import { PalletsList } from "@/modules/pallets/components/lists/pallets-list/PalletsList";
import { PalletsByRowContainerSkeleton } from "./PalletsByRowContainerSkeleton";

interface PalletsByRowContainerViewProps {
  pallets: PalletShortDto[] | undefined;
  rowId: string;
  isLoading: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function PalletsByRowContainerView({
  pallets,
  rowId,
  isLoading,
  refreshing,
  onRefresh,
}: PalletsByRowContainerViewProps) {
  if (isLoading) {
    return <PalletsByRowContainerSkeleton />;
  }

  return (
    <ThemedBox className="flex-1">
      <PalletsList
        pallets={pallets}
        rowId={rowId}
        refreshing={refreshing}
        onRefresh={onRefresh}
      />
    </ThemedBox>
  );
}
