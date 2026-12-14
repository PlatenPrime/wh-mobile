import { EmptyView } from "@/components/empty-view/EmptyView";
import { ThemedFlatList, ThemedBox } from "@/components/themed";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { ArtsGridCard } from "@/modules/arts/components/cards/arts-grid-card/ArtsGridCard";
import { RefreshControl } from "react-native";

interface ViewProps {
  arts: ArtDto[] | undefined;
  onEndReached?: () => void;
  onEndReachedThreshold?: number;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function ArtsGridView({
  arts,
  onEndReached,
  onEndReachedThreshold = 0.5,
  refreshing = false,
  onRefresh,
}: ViewProps) {
  if (!arts || arts.length === 0) {
    return (
      <EmptyView title="Нічого не знайдено" message="Спробуйте інший запит" />
    );
  }

  return (
    <ThemedFlatList
      data={arts}
      renderItem={({ item }) => (
        <ThemedBox className="mb-2">
          <ArtsGridCard art={item} />
        </ThemedBox>
      )}
      keyExtractor={(item) => item.artikul}
      numColumns={1}
      contentContainerClassName="p-2"
      onEndReached={onEndReached}
      onEndReachedThreshold={onEndReachedThreshold}
      showsVerticalScrollIndicator={false}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
    />
  );
}
