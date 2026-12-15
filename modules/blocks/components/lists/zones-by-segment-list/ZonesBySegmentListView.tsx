import { ThemedFlatList, ThemedBox } from "@/components/themed";
import {
  LIST_CONTENT_CLASS,
  LIST_ITEM_WRAPPER_CLASS,
} from "@/constants/list-layout";
import { RefreshControl } from "react-native";
import type { ZoneWithSegmentDto } from "@/modules/blocks/api/types";
import {
  ZoneBySegmentCard,
  type ZoneSegmentNavContext,
} from "@/modules/blocks/components/cards/zone-by-segment-card";
import { ThemedText } from "@/components/themed/themed-text";

interface ZonesBySegmentListViewProps {
  zones: ZoneWithSegmentDto[] | undefined;
  navContext?: ZoneSegmentNavContext;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function ZonesBySegmentListView({
  zones,
  navContext,
  refreshing = false,
  onRefresh,
}: ZonesBySegmentListViewProps) {
  if (!zones || zones.length === 0) {
    return (
      <ThemedBox className="flex-1 items-center justify-center py-8">
        <ThemedText type="default" className="text-center">
          Немає зон для відображення
        </ThemedText>
      </ThemedBox>
    );
  }

  return (
    <ThemedFlatList
      data={zones}
      renderItem={({ item }) => (
        <ThemedBox className={LIST_ITEM_WRAPPER_CLASS}>
          <ZoneBySegmentCard zone={item} navContext={navContext} />
        </ThemedBox>
      )}
      keyExtractor={(item) => item._id}
      className="flex-1"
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
