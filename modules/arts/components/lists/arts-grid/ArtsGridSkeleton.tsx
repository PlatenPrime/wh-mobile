import { ThemedFlatList, ThemedBox } from "@/components/themed";
import {
  LIST_CONTENT_CLASS,
  LIST_ITEM_WRAPPER_CLASS,
} from "@/constants/list-layout";
import { ArtGridCardSkeleton } from "@/modules/arts/components/cards/arts-grid-card/ArtGridCardSkeleton";

export function ArtsGridSkeleton() {
  return (
    <ThemedFlatList
      data={Array.from({ length: 10 })}
      renderItem={() => (
        <ThemedBox className={LIST_ITEM_WRAPPER_CLASS}>
          <ArtGridCardSkeleton />
        </ThemedBox>
      )}
      keyExtractor={(_, index) => `skeleton-${index}`}
      numColumns={1}
      contentContainerClassName={LIST_CONTENT_CLASS}
      showsVerticalScrollIndicator={false}
    />
  );
}
