import { PageLayout } from "@/components/layout/page-layout";
import { ThemedText } from "@/components/themed/themed-text";
import { BoxScanFetcher } from "@/modules/boxes/components/fetchers/box-scan-fetcher/BoxScanFetcher";
import { usePalletByIdQuery } from "@/modules/pallets/api/hooks/queries/usePalletByIdQuery";
import { PosesByPalletContainerSkeleton } from "@/modules/poses/components/containers/poses-by-pallet-container/PosesByPalletContainerSkeleton";
import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";

export default function PalletBoxScanScreen() {
  const params = useLocalSearchParams<{ palletId: string }>();
  const palletId =
    typeof params.palletId === "string"
      ? params.palletId
      : params.palletId?.[0];
  const { data, isLoading } = usePalletByIdQuery(palletId);

  if (!palletId) {
    return (
      <PageLayout title="Палета не знайдена">
        <View className="flex-1 items-center justify-center">
          <ThemedText type="body">ID палети не знайдено</ThemedText>
        </View>
      </PageLayout>
    );
  }

  if (isLoading) {
    return (
      <PageLayout title="Сканування коробок">
        <PosesByPalletContainerSkeleton />
      </PageLayout>
    );
  }

  if (!data) {
    return (
      <PageLayout title="Палета не знайдена">
        <View className="flex-1 items-center justify-center">
          <ThemedText type="body">Палета не знайдена</ThemedText>
        </View>
      </PageLayout>
    );
  }

  return <BoxScanFetcher pallet={data} />;
}
