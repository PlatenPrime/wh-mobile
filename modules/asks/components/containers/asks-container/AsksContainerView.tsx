import { SkladPreferenceToggle } from "@/components/shared/sklad-preference-toggle/SkladPreferenceToggle";
import { ThemedText } from "@/components/themed/themed-text";
import { ThemedBox, ThemedHStack } from "@/components/themed";
import { ThemedIcon } from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import { usePersistedScroll } from "@/hooks/use-persisted-scroll";
import { useSkladPreference } from "@/hooks/use-sklad-preference";
import type { GetAsksByDateResponse } from "@/modules/asks/api/types/dto";
import { AsksList } from "@/modules/asks/components/lists/asks-list/AsksList";
import { formatDate, formatDateForAPI } from "@/modules/asks/utils/format-date";
import type { ElementRef } from "react";
import { useMemo } from "react";
import {
  ScrollView,
  TouchableOpacity,
  View,
  RefreshControl,
} from "react-native";

interface AsksContainerViewProps {
  selectedDate: Date;
  data: GetAsksByDateResponse;
  isFetching: boolean;
  onPreviousDay: () => void;
  onNextDay: () => void;
  onDateSelect: (date: Date | undefined) => void;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function AsksContainerView({
  selectedDate,
  data,
  isFetching,
  onPreviousDay,
  onNextDay,
  refreshing = false,
  onRefresh,
}: AsksContainerViewProps) {
  const formattedDate = formatDate(selectedDate);
  const scrollKey = `refiling:asks:${formatDateForAPI(selectedDate)}`;
  const { listRef, onScroll, scrollEventThrottle } =
    usePersistedScroll<ElementRef<typeof ScrollView>>(scrollKey);
  const { preference, setPreference } = useSkladPreference();

  const filteredAsks = useMemo(() => {
    if (preference === "both") {
      return data.data;
    }
    return data.data.filter((ask) => ask.sklad === preference);
  }, [data.data, preference]);

  return (
    <>
      <ScrollView
        ref={listRef}
        className="flex-1"
        contentContainerClassName="gap-4 p-4"
        onScroll={onScroll}
        scrollEventThrottle={scrollEventThrottle}
        refreshControl={
          onRefresh ? (
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          ) : undefined
        }
      >
        <View className="gap-2">
          <ThemedHStack className="items-center justify-between">
            <TouchableOpacity onPress={onPreviousDay}>
              <ThemedIcon
                family="MaterialIcons"
                name="chevron-left"
                size={32}
                color={SemanticColors.iconColors.indigo}
              />
            </TouchableOpacity>
            <ThemedText type="title" className="text-lg">
              {formattedDate}
            </ThemedText>
            <TouchableOpacity onPress={onNextDay}>
              <ThemedIcon
                family="MaterialIcons"
                name="chevron-right"
                size={32}
                color={SemanticColors.iconColors.indigo}
              />
            </TouchableOpacity>
          </ThemedHStack>
          <ThemedBox className="border-b border-outline-50" />

          <SkladPreferenceToggle
            value={preference}
            onChange={(next) => {
              void setPreference(next);
            }}
          />

          {data.count > 0 && (
            <ThemedHStack className="items-center justify-center">
              <ThemedText type="default" className="text-lg font-semibold">
                {data.completedCount + data.rejectedCount}/{data.count}
              </ThemedText>
            </ThemedHStack>
          )}
        </View>

        <View style={{ opacity: isFetching ? 0.5 : 1 }}>
          <AsksList asks={filteredAsks} />
        </View>
      </ScrollView>
    </>
  );
}
