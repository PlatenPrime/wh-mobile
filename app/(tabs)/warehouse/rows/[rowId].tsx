import { useLocalSearchParams } from "expo-router";
import { PageLayout } from "@/components/layout/page-layout";
import { View } from "react-native";
import { ThemedText } from "@/components/themed/themed-text";
import { useRowByIdQuery } from "@/modules/rows/api/hooks/queries/useRowByIdQuery";
import { RowDetailHeaderActions } from "@/modules/rows/components/actions/row-detail-header-actions";
import { PalletsByRowFetcher } from "@/modules/pallets/components/fetchers/pallets-by-row-fetcher/PalletsByRowFetcher";
import { PalletsByRowContainerSkeleton } from "@/modules/pallets/components/containers/pallets-by-row-container/PalletsByRowContainerSkeleton";
import type { RowDto } from "@/modules/rows/api/types/dto";

interface RowDetailContentProps {
  row: RowDto;
  rowId: string;
}

function RowDetailContent({ row, rowId }: RowDetailContentProps) {
  return (
    <View className="flex-1">
      <RowDetailHeaderActions row={row} />
      <PalletsByRowFetcher rowId={rowId} />
    </View>
  );
}

export default function RowDetailScreen() {
  const params = useLocalSearchParams<{ rowId: string }>();
  const rowId =
    typeof params.rowId === "string" ? params.rowId : params.rowId?.[0];
  const { data, isLoading } = useRowByIdQuery(rowId);

  if (!rowId) {
    return (
      <PageLayout title="Ряд не знайдено">
        <View className="flex-1 items-center justify-center">
          <ThemedText type="body">ID ряду не знайдено</ThemedText>
        </View>
      </PageLayout>
    );
  }

  if (isLoading) {
    return (
      <PageLayout title="Ряд">
        <PalletsByRowContainerSkeleton />
      </PageLayout>
    );
  }

  if (!data) {
    return (
      <PageLayout title="Ряд не знайдено">
        <View className="flex-1 items-center justify-center">
          <ThemedText type="body">Ряд не знайдено</ThemedText>
        </View>
      </PageLayout>
    );
  }

  const row = data;

  return (
    <PageLayout
      title={`Ряд:  ${row.title}`}
      breadcrumbs={[
        { label: "Ряди", href: "/(tabs)/warehouse/rows" },
        { label: row.title },
      ]}
    >
      <RowDetailContent row={row} rowId={rowId} />
    </PageLayout>
  );
}
