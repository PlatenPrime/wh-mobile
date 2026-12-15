import { ThemedFlatList, ThemedBox } from "@/components/themed";
import {
  LIST_CONTENT_CLASS,
  LIST_ITEM_WRAPPER_CLASS,
} from "@/constants/list-layout";
import { ThemedText } from "@/components/themed/themed-text";
import { usePersistedScroll } from "@/hooks/use-persisted-scroll";
import type { RowDto } from "@/modules/rows/api/types/dto";
import { RowCard } from "@/modules/rows/components/cards/row-card/RowCard";
import type { ElementRef } from "react";
import { FlatList, RefreshControl } from "react-native";

const ROWS_SCROLL_KEY = "warehouse:rows";

interface RowsListViewProps {
  rows: RowDto[] | undefined;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function RowsListView({
  rows,
  refreshing = false,
  onRefresh,
}: RowsListViewProps) {
  const { listRef, onScroll, scrollEventThrottle } =
    usePersistedScroll<ElementRef<typeof FlatList<RowDto>>>(ROWS_SCROLL_KEY);

  if (!rows || rows.length === 0) {
    return (
      <ThemedBox className="flex-1 items-center justify-center py-8">
        <ThemedText type="default" className="text-center">
          Немає рядів для відображення
        </ThemedText>
      </ThemedBox>
    );
  }

  return (
    <ThemedFlatList
      ref={listRef}
      data={rows}
      renderItem={({ item }) => (
        <ThemedBox className={LIST_ITEM_WRAPPER_CLASS}>
          <RowCard row={item} />
        </ThemedBox>
      )}
      keyExtractor={(item) => item._id}
      contentContainerClassName={LIST_CONTENT_CLASS}
      onScroll={onScroll}
      scrollEventThrottle={scrollEventThrottle}
      showsVerticalScrollIndicator={false}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
    />
  );
}
