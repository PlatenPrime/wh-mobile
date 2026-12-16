import { ThemedFlatList, ThemedBox } from "@/components/themed";
import {
  LIST_CONTENT_CLASS,
  LIST_ITEM_WRAPPER_CLASS,
} from "@/constants/list-layout";
import { useBreakpointValue } from "@/lib/breakpoints";
import { cn } from "@/lib/utils";
import { ArtGridCardSkeleton } from "@/modules/arts/components/cards/arts-grid-card/ArtGridCardSkeleton";
import { useCallback } from "react";

export function ArtsGridSkeleton() {
  const numColumns = useBreakpointValue({ base: 1, md: 2 }) ?? 1;

  const renderItem = useCallback(
    () => (
      <ThemedBox
        className={cn(
          LIST_ITEM_WRAPPER_CLASS,
          numColumns > 1 && "min-w-0 flex-1 self-stretch",
        )}
      >
        <ArtGridCardSkeleton />
      </ThemedBox>
    ),
    [numColumns],
  );

  return (
    <ThemedFlatList
      key={`arts-grid-skeleton-${numColumns}`}
      data={Array.from({ length: 10 })}
      renderItem={renderItem}
      keyExtractor={(_, index) => `skeleton-${index}`}
      numColumns={numColumns}
      columnWrapperClassName={
        numColumns > 1 ? "items-stretch gap-2" : undefined
      }
      contentContainerClassName={LIST_CONTENT_CLASS}
      windowSize={7}
      initialNumToRender={12}
      showsVerticalScrollIndicator={false}
    />
  );
}
