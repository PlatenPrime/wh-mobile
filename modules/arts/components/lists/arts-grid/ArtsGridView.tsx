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
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { ArtsGridCard } from "@/modules/arts/components/cards/arts-grid-card/ArtsGridCard";
import { useEffect, useRef, type ElementRef } from "react";
import { FlatList, RefreshControl } from "react-native";

const ARTS_SCROLL_KEY = "arts:index";

interface ViewProps {
  arts: ArtDto[] | undefined;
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
    usePersistedScroll<ElementRef<typeof FlatList<ArtDto>>>(ARTS_SCROLL_KEY);
  const previousSearchRef = useRef(search);

  useEffect(() => {
    if (previousSearchRef.current === search) {
      return;
    }

    previousSearchRef.current = search;
    clearPersistedScroll(ARTS_SCROLL_KEY);
    listRef.current?.scrollToOffset?.({ offset: 0, animated: false });
  }, [listRef, search]);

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
      ref={listRef}
      data={arts}
      renderItem={({ item }) => (
        <ThemedBox className={LIST_ITEM_WRAPPER_CLASS}>
          <ArtsGridCard art={item} />
        </ThemedBox>
      )}
      keyExtractor={(item) => item.artikul}
      numColumns={1}
      contentContainerClassName={LIST_CONTENT_CLASS}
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
