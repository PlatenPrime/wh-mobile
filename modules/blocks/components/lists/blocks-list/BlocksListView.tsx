import { ThemedFlatList, ThemedBox } from "@/components/themed";
import {
  LIST_CONTENT_CLASS,
  LIST_ITEM_WRAPPER_CLASS,
} from "@/constants/list-layout";
import { RefreshControl } from "react-native";
import type { BlockDto } from "@/modules/blocks/api/types";
import { BlockCard } from "@/modules/blocks/components/cards/block-card";
import { ThemedText } from "@/components/themed/themed-text";

interface BlocksListViewProps {
  blocks: BlockDto[] | undefined;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function BlocksListView({
  blocks,
  refreshing = false,
  onRefresh,
}: BlocksListViewProps) {
  if (!blocks || blocks.length === 0) {
    return (
      <ThemedBox className="flex-1 items-center justify-center py-8">
        <ThemedText type="default" className="text-center">
          Немає блоків для відображення
        </ThemedText>
      </ThemedBox>
    );
  }

  return (
    <ThemedFlatList
      data={blocks}
      renderItem={({ item }) => (
        <ThemedBox className={LIST_ITEM_WRAPPER_CLASS}>
          <BlockCard block={item} />
        </ThemedBox>
      )}
      keyExtractor={(item) => item._id}
      contentContainerClassName={LIST_CONTENT_CLASS}
      showsVerticalScrollIndicator={false}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
    />
  );
}
