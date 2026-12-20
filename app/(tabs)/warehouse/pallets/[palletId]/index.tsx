import { useLocalSearchParams } from "expo-router";
import { PageLayout } from "@/components/layout/page-layout";
import { View } from "react-native";
import { ThemedText } from "@/components/themed/themed-text";
import { usePalletByIdQuery } from "@/modules/pallets/api/hooks/queries/usePalletByIdQuery";
import { PalletContainer } from "@/modules/pallets/components/containers/pallet-container";
import { PosesByPalletContainerSkeleton } from "@/modules/poses/components/containers/poses-by-pallet-container/PosesByPalletContainerSkeleton";

export default function PalletDetailScreen() {
  const params = useLocalSearchParams<{ palletId: string }>();
  const palletId =
    typeof params.palletId === "string"
      ? params.palletId
      : params.palletId?.[0];
  const { data, isLoading, refetch } = usePalletByIdQuery(palletId);

  if (!palletId) {
    return (
      <PageLayout title="Паллета не знайдено">
        <View className="flex-1 items-center justify-center">
          <ThemedText type="body">ID палети не знайдено</ThemedText>
        </View>
      </PageLayout>
    );
  }

  if (isLoading) {
    return (
      <PageLayout title="Палета">
        <PosesByPalletContainerSkeleton />
      </PageLayout>
    );
  }

  if (!data) {
    return (
      <PageLayout title="Паллета не знайдено">
        <View className="flex-1 items-center justify-center">
          <ThemedText type="body">Паллета не знайдено</ThemedText>
        </View>
      </PageLayout>
    );
  }

  const pallet = data;

  const handlePosCreated = () => {
    refetch();
  };

  const rowId = pallet.rowData?._id ?? pallet.row;
  const rowTitle = pallet.rowData?.title ?? "Ряд";
  const hasRowId = typeof rowId === "string" && rowId.length > 0;

  return (
    <PageLayout
      title={`Палета: ${pallet.title}`}
      breadcrumbs={[
        { label: "Ряди", href: "/(tabs)/warehouse/rows" },
        {
          label: rowTitle,
          href: hasRowId
            ? {
                pathname: "/(tabs)/warehouse/rows/[rowId]",
                params: { rowId },
              }
            : undefined,
        },
        { label: pallet.title },
      ]}
    >
      <PalletContainer pallet={pallet} onPosCreated={handlePosCreated} />
    </PageLayout>
  );
}
