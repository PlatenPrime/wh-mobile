import { PageLayout } from "@/components/layout/page-layout";
import type { BreadcrumbItem } from "@/components/layout/header";
import { WarehouseAdminGuard } from "@/components/guards/warehouse-admin-guard";
import { ThemedText } from "@/components/themed/themed-text";
import { useZoneByIdQuery } from "@/modules/zones/api/hooks/queries/useZoneByIdQuery";
import {
  ZoneContainer,
  ZoneContainerSkeleton,
} from "@/modules/zones/components/containers/zone-container";
import { ZoneFetcher } from "@/modules/zones/components/fetchers/zone-fetcher/ZoneFetcher";
import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";

function pickParam(value: string | string[] | undefined): string | undefined {
  if (typeof value === "string") return value;
  return value?.[0];
}

export default function ZoneDetailScreen() {
  const params = useLocalSearchParams<{
    id: string;
    blockId?: string;
    blockTitle?: string;
    segId?: string;
    segmentLabel?: string;
  }>();
  const id = pickParam(params.id);
  const blockId = pickParam(params.blockId);
  const blockTitle = pickParam(params.blockTitle);
  const segId = pickParam(params.segId);
  const segmentLabel = pickParam(params.segmentLabel);
  const { data, isLoading } = useZoneByIdQuery(id);

  const hasSegmentContext = Boolean(blockId && segId);
  const zoneTitle = data?.title;

  const breadcrumbs: BreadcrumbItem[] | undefined = zoneTitle
    ? hasSegmentContext
      ? [
          { label: "Блоки", href: "/(tabs)/warehouse/blocks" },
          {
            label: blockTitle ?? "Блок",
            href: {
              pathname: "/(tabs)/warehouse/blocks/[id]",
              params: { id: blockId! },
            },
          },
          {
            label: segmentLabel ?? "Сегмент",
            href: {
              pathname: "/(tabs)/warehouse/blocks/[id]/segments/[segId]",
              params: { id: blockId!, segId: segId! },
            },
          },
          { label: zoneTitle },
        ]
      : [
          { label: "Зони", href: "/(tabs)/warehouse/zones" },
          { label: zoneTitle },
        ]
    : undefined;

  return (
    <WarehouseAdminGuard>
      {!id ? (
        <PageLayout title="Зона не знайдена" useHeroGradient>
          <View className="flex-1 items-center justify-center">
            <ThemedText type="default">ID зони не знайдено</ThemedText>
          </View>
        </PageLayout>
      ) : isLoading ? (
        <PageLayout title="Завантаження..." useHeroGradient>
          <View className="flex-1 items-center justify-center">
            <ThemedText type="default">Завантаження...</ThemedText>
          </View>
        </PageLayout>
      ) : !data ? (
        <PageLayout title="Зона не знайдена" useHeroGradient>
          <View className="flex-1 items-center justify-center">
            <ThemedText type="default">Зону не знайдено</ThemedText>
          </View>
        </PageLayout>
      ) : (
        <PageLayout
          title={`Зона: ${data.title}`}
          useHeroGradient
          breadcrumbs={breadcrumbs}
        >
          <ZoneFetcher
            id={id}
            ContainerComponent={ZoneContainer}
            SkeletonComponent={ZoneContainerSkeleton}
          />
        </PageLayout>
      )}
    </WarehouseAdminGuard>
  );
}
