import { PageLayout } from "@/components/layout/page-layout";
import { WarehouseAdminGuard } from "@/components/guards/warehouse-admin-guard";
import { ThemedText } from "@/components/themed/themed-text";
import { useSegmentQuery } from "@/modules/blocks/api/hooks/queries/useSegmentQuery";
import { SegmentFetcher } from "@/modules/blocks/components/fetchers/segment-fetcher";
import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";

export default function SegmentScreen() {
  const params = useLocalSearchParams<{ id: string; segId: string }>();
  const id = typeof params.id === "string" ? params.id : params.id?.[0];
  const segId =
    typeof params.segId === "string" ? params.segId : params.segId?.[0];
  const { data: segment, isLoading } = useSegmentQuery({
    id: segId ?? "",
    enabled: !!segId,
  });

  const blockId = id ?? segment?.blockData?._id ?? segment?.block;
  const blockTitle = segment?.blockData?.title ?? "Блок";
  const segmentLabel = segment != null ? `Сегмент ${segment.order}` : "Сегмент";

  return (
    <WarehouseAdminGuard>
      {!segId ? (
        <PageLayout title="Сегмент не знайдено">
          <View className="flex-1 items-center justify-center">
            <ThemedText type="default">ID сегмента не знайдено</ThemedText>
          </View>
        </PageLayout>
      ) : isLoading ? (
        <PageLayout title="Завантаження...">
          <SegmentFetcher segId={segId} />
        </PageLayout>
      ) : !segment ? (
        <PageLayout title="Сегмент не знайдено">
          <SegmentFetcher segId={segId} />
        </PageLayout>
      ) : (
        <PageLayout
          title={segmentLabel}
          breadcrumbs={[
            { label: "Блоки", href: "/(tabs)/warehouse/blocks" },
            {
              label: blockTitle,
              href: blockId
                ? {
                    pathname: "/(tabs)/warehouse/blocks/[id]",
                    params: { id: blockId },
                  }
                : undefined,
            },
            { label: segmentLabel },
          ]}
        >
          <SegmentFetcher segId={segId} />
        </PageLayout>
      )}
    </WarehouseAdminGuard>
  );
}
