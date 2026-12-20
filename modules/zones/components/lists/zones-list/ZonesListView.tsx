import { ThemedFlatList, ThemedBox } from "@/components/themed";
import {
  LIST_CONTENT_CLASS,
  LIST_ITEM_WRAPPER_CLASS,
} from "@/constants/list-layout";
import { RefreshControl } from "react-native";
import type { ZoneDto } from "@/modules/zones/api/types/dto";
import { ZoneCard } from "@/modules/zones/components/cards/zone-card/ZoneCard";
import { ThemedText } from "@/components/themed/themed-text";

interface ZonesListViewProps {
  zones: ZoneDto[] | undefined;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function ZonesListView({
  zones,
  refreshing = false,
  onRefresh,
}: ZonesListViewProps) {
  if (!zones || zones.length === 0) {
    return (
      <ThemedBox className="flex-1 items-center justify-center py-8">
        <ThemedText type="body" className="text-center">
          Немає зон для відображення
        </ThemedText>
      </ThemedBox>
    );
  }

  return (
    <ThemedFlatList
      className="flex-1"
      data={zones}
      renderItem={({ item }) => (
        <ThemedBox className={LIST_ITEM_WRAPPER_CLASS}>
          <ZoneCard zone={item} />
        </ThemedBox>
      )}
      keyExtractor={(item) => item._id}
      contentContainerClassName={LIST_CONTENT_CLASS}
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
