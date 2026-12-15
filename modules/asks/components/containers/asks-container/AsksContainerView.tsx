import { SkladPreferenceToggle } from "@/components/shared/sklad-preference-toggle/SkladPreferenceToggle";
import {
  ThemedBox,
  ThemedHStack,
  ThemedIcon,
  ThemedInputField,
  ThemedPressable,
} from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { SemanticColors } from "@/constants/theme";
import { usePersistedScroll } from "@/hooks/use-persisted-scroll";
import { useSkladPreference } from "@/hooks/use-sklad-preference";
import type {
  AskDto,
  GetAsksByArtikulResponse,
  GetAsksByDateResponse,
} from "@/modules/asks/api/types/dto";
import type { AskStatusFilter } from "@/modules/asks/components/fetchers/asks-fetcher/AsksFetcher";
import { AsksList } from "@/modules/asks/components/lists/asks-list/AsksList";
import { formatDate, formatDateForAPI } from "@/modules/asks/utils/format-date";
import { artikulDigits } from "@/utils/artikul-input";
import type { ElementRef } from "react";
import { useMemo } from "react";
import {
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";

type AsksListData = GetAsksByDateResponse | GetAsksByArtikulResponse;

const STATUS_FILTERS: { value: AskStatusFilter; label: string }[] = [
  { value: "all", label: "Усі" },
  { value: "new", label: "Нові" },
  { value: "processing", label: "В процесі" },
  { value: "completed", label: "Завершені" },
  { value: "rejected", label: "Відмова" },
];

function matchesStatus(ask: AskDto, filter: AskStatusFilter): boolean {
  if (filter === "all") {
    return true;
  }
  if (filter === "completed") {
    return ask.status === "completed" || ask.status === "solved";
  }
  if (filter === "rejected") {
    return ask.status === "rejected" || ask.status === "fail";
  }
  return ask.status === filter;
}

interface AsksContainerViewProps {
  selectedDate: Date;
  data: AsksListData;
  mode: "by-date" | "by-artikul";
  isFetching: boolean;
  onPreviousDay: () => void;
  onNextDay: () => void;
  statusFilter: AskStatusFilter;
  onStatusFilterChange: (filter: AskStatusFilter) => void;
  artikulFilter: string;
  onArtikulFilterChange: (value: string) => void;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function AsksContainerView({
  selectedDate,
  data,
  mode,
  isFetching,
  onPreviousDay,
  onNextDay,
  statusFilter,
  onStatusFilterChange,
  artikulFilter,
  onArtikulFilterChange,
  refreshing = false,
  onRefresh,
}: AsksContainerViewProps) {
  const formattedDate = formatDate(selectedDate);
  const dateString = formatDateForAPI(selectedDate);
  const scrollKey = `refiling:asks:${dateString}`;
  const { listRef, onScroll, scrollEventThrottle } =
    usePersistedScroll<ElementRef<typeof ScrollView>>(scrollKey);
  const { preference, setPreference } = useSkladPreference();

  const filteredAsks = useMemo(() => {
    const artikulQuery = artikulDigits(artikulFilter);
    return data.data.filter((ask) => {
      if (preference !== "both" && ask.sklad !== preference) {
        return false;
      }
      if (!matchesStatus(ask, statusFilter)) {
        return false;
      }
      if (mode === "by-artikul") {
        if (formatDateForAPI(new Date(ask.createdAt)) !== dateString) {
          return false;
        }
      } else if (
        artikulQuery.length > 0 &&
        !artikulDigits(ask.artikul).includes(artikulQuery)
      ) {
        return false;
      }
      return true;
    });
  }, [data.data, preference, statusFilter, mode, dateString, artikulFilter]);

  const progressLabel = useMemo(() => {
    const done = filteredAsks.filter(
      (ask) =>
        ask.status === "completed" ||
        ask.status === "solved" ||
        ask.status === "rejected" ||
        ask.status === "fail",
    ).length;
    return `${done}/${filteredAsks.length}`;
  }, [filteredAsks]);

  return (
    <ScrollView
      ref={listRef}
      className="flex-1"
      contentContainerClassName="gap-2 p-2"
      onScroll={onScroll}
      scrollEventThrottle={scrollEventThrottle}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
      keyboardShouldPersistTaps="handled"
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

        <View className="gap-1">
          <ThemedText type="default" className="text-xs opacity-70">
            Артикул
          </ThemedText>
          <ThemedInputField
            value={artikulFilter}
            onChangeText={onArtikulFilterChange}
            placeholder="Фільтр за артикулом"
            keyboardType="number-pad"
            maxLength={9}
          />
        </View>

        <View className="flex-row flex-wrap gap-2">
          {STATUS_FILTERS.map((chip) => {
            const isActive = statusFilter === chip.value;
            return (
              <ThemedPressable
                key={chip.value}
                onPress={() => onStatusFilterChange(chip.value)}
                className={`rounded-md border px-2.5 py-1.5 ${
                  isActive
                    ? "border-info-500 bg-info-50/25"
                    : "border-outline-50 bg-background-50"
                }`}
              >
                <ThemedText
                  className={`text-xs ${isActive ? "font-semibold" : ""}`}
                >
                  {chip.label}
                </ThemedText>
              </ThemedPressable>
            );
          })}
        </View>

        <SkladPreferenceToggle
          value={preference}
          onChange={(next) => {
            void setPreference(next);
          }}
        />

        {filteredAsks.length > 0 && (
          <ThemedHStack className="items-center justify-center">
            <ThemedText type="default" className="text-lg font-semibold">
              {progressLabel}
            </ThemedText>
          </ThemedHStack>
        )}
      </View>

      <View style={{ opacity: isFetching ? 0.5 : 1 }}>
        <AsksList asks={filteredAsks} />
      </View>
    </ScrollView>
  );
}
