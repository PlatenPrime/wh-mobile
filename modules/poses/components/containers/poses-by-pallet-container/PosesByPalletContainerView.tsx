import { View } from "react-native";
import type { IPos } from "@/modules/poses/api/types";
import { PosesList } from "@/modules/poses/components/lists/poses-list/PosesList";
import { PosesByPalletContainerSkeleton } from "./PosesByPalletContainerSkeleton";

interface PosesByPalletContainerViewProps {
  poses: IPos[] | undefined;
  isLoading: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function PosesByPalletContainerView({
  poses,
  isLoading,
  refreshing,
  onRefresh,
}: PosesByPalletContainerViewProps) {
  if (isLoading) {
    return <PosesByPalletContainerSkeleton />;
  }

  return (
    <View className="flex-1">
      <PosesList poses={poses} refreshing={refreshing} onRefresh={onRefresh} />
    </View>
  );
}
