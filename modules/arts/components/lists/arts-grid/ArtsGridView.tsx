import { EmptyView } from "@/components/empty-view/EmptyView";
import { ThemedFlatList, ThemedBox } from "@/components/themed";
import {
  LIST_CONTENT_CLASS,
  LIST_ITEM_WRAPPER_CLASS,
} from "@/constants/list-layout";
import {
  clearPersistedScroll,
  usePersistedScroll,
} from "@/hooks/use-persisted-scroll";
import { useBreakpointValue } from "@/lib/breakpoints";
import { cn } from "@/lib/utils";
import { ArtsGridCard } from "@/modules/arts/components/cards/arts-grid-card/ArtsGridCard";
import type { ArtGridListItem } from "@/modules/arts/components/cards/arts-grid-card/types";
import { useCallback, useEffect, useRef, type ElementRef } from "react";
import { FlatList, Platform, RefreshControl } from "react-native";

const ARTS_SCROLL_KEY = "arts:index";

interface ViewProps {
  arts: ArtGridListItem[] | undefined;
  search?: string;
  onEndReached?: () => void;
  onEndReachedThreshold?: number;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function ArtsGridView({
  arts,
  search = "",
  onEndReached,
  onEndReachedThreshold = 0.5,
  refreshing = false,
  onRefresh,
}: ViewProps) {
  const { listRef, onScroll, scrollEventThrottle } =
    usePersistedScroll<ElementRef<typeof FlatList<ArtGridListItem>>>(
      ARTS_SCROLL_KEY,
    );
  const previousSearchRef = useRef(search);
  const numColumns = useBreakpointValue({ base: 1, md: 2 }) ?? 1;

  useEffect(() => {
    if (previousSearchRef.current === search) {
      return;
    }

    previousSearchRef.current = search;
    clearPersistedScroll(ARTS_SCROLL_KEY);
    listRef.current?.scrollToOffset?.({ offset: 0, animated: false });
  }, [listRef, search]);

  const renderItem = useCallback(
    ({ item }: { item: ArtGridListItem }) => (
      <ThemedBox
        className={cn(
          LIST_ITEM_WRAPPER_CLASS,
          numColumns > 1 && "min-w-0 flex-1 self-stretch",
        )}
      >
        <ArtsGridCard item={item} />
      </ThemedBox>
    ),
    [numColumns],
  );

  const keyExtractor = useCallback((item: ArtGridListItem) => item.artikul, []);

  if (!arts || arts.length === 0) {
    return (
      <EmptyView
        title="Нічого не знайдено"
        message="Шукайте артикул (1234-5678 або 8 цифр), назву чи штрихкод етикетки — усе в одному полі"
      />
    );
  }

  return (
    <ThemedFlatList
      key={`arts-grid-${numColumns}`}
      ref={listRef}
      data={arts}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      numColumns={numColumns}
      columnWrapperClassName={
        numColumns > 1 ? "items-stretch gap-2" : undefined
      }
      contentContainerClassName={LIST_CONTENT_CLASS}
      windowSize={7}
      initialNumToRender={12}
      maxToRenderPerBatch={8}
      removeClippedSubviews={Platform.OS === "android"}
      onEndReached={onEndReached}
      onEndReachedThreshold={onEndReachedThreshold}
      onScroll={onScroll}
      scrollEventThrottle={scrollEventThrottle}
      showsVerticalScrollIndicator={false}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
    />
  );
}
