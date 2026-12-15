import { ThemedFlatList, ThemedBox } from "@/components/themed";
import {
  LIST_CONTENT_CLASS,
  LIST_ITEM_WRAPPER_CLASS,
} from "@/constants/list-layout";
import { cn } from "@/lib/utils";
import { RefreshControl } from "react-native";
import type { PalletShortDto } from "@/modules/pallets/api/types";
import { PalletCard } from "@/modules/pallets/components/cards/pallet-card/PalletCard";
import { ThemedText } from "@/components/themed/themed-text";

interface PalletsListViewProps {
  pallets: PalletShortDto[] | undefined;
  rowId: string;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function PalletsListView({
  pallets,
  rowId,
  refreshing = false,
  onRefresh,
}: PalletsListViewProps) {
  if (!pallets || pallets.length === 0) {
    return (
      <ThemedBox className="flex-1 items-center justify-center py-8">
        <ThemedText type="default" className="text-center">
          Немає паллет для відображення
        </ThemedText>
      </ThemedBox>
    );
  }

  return (
    <ThemedFlatList
      className="flex-1"
      data={pallets}
      numColumns={2}
      columnWrapperClassName="items-stretch gap-2"
      renderItem={({ item }) => (
        <ThemedBox
          className={cn(LIST_ITEM_WRAPPER_CLASS, "min-w-0 flex-1 self-stretch")}
        >
          <PalletCard pallet={item} rowId={rowId} compact />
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
