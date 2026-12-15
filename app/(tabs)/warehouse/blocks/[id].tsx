import { PageLayout } from "@/components/layout/page-layout";
import { WarehouseAdminGuard } from "@/components/guards/warehouse-admin-guard";
import { ThemedText } from "@/components/themed/themed-text";
import { useBlockQuery } from "@/modules/blocks/api/hooks/queries/useBlockQuery";
import { BlockFetcher } from "@/modules/blocks/components/fetchers/block-fetcher";
import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";

export default function BlockScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const id = typeof params.id === "string" ? params.id : params.id?.[0];
  const { data: block, isLoading } = useBlockQuery({
    id: id ?? "",
    enabled: !!id,
  });

  return (
    <WarehouseAdminGuard>
      {!id ? (
        <PageLayout title="Блок не знайдено">
          <View className="flex-1 items-center justify-center">
            <ThemedText type="default">ID блоку не знайдено</ThemedText>
          </View>
        </PageLayout>
      ) : isLoading ? (
        <PageLayout title="Завантаження...">
          <BlockFetcher blockId={id} />
        </PageLayout>
      ) : !block ? (
        <PageLayout title="Блок не знайдено">
          <BlockFetcher blockId={id} />
        </PageLayout>
      ) : (
        <PageLayout
          title={`Блок: ${block.title}`}
          breadcrumbs={[
            { label: "Блоки", href: "/(tabs)/warehouse/blocks" },
            { label: block.title },
          ]}
        >
          <BlockFetcher blockId={id} />
        </PageLayout>
      )}
    </WarehouseAdminGuard>
  );
}
