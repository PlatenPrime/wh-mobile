import { FilterChip } from "@/components/shared/filter-chip";
import { SkladPreferenceToggle } from "@/components/shared/sklad-preference-toggle/SkladPreferenceToggle";
import {
  ThemedBox,
  ThemedHStack,
  ThemedIcon,
  ThemedInput,
  ThemedInputField,
} from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { usePersistedScroll } from "@/hooks/use-persisted-scroll";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { useSkladPreference } from "@/hooks/use-sklad-preference";
import type {
  AskDto,
  GetAsksByArtikulResponse,
  GetAsksByDateResponse,
} from "@/modules/asks/api/types/dto";
import type { AskStatusFilter } from "@/modules/asks/components/fetchers/asks-fetcher/AsksFetcher";
import { AsksList } from "@/modules/asks/components/lists/asks-list/AsksList";
import { ASKS_LIST_CONTENT_CLASS } from "@/constants/list-layout";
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
  const colors = useThemeColors();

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
      contentContainerClassName={ASKS_LIST_CONTENT_CLASS}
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
              color={colors.primary}
            />
          </TouchableOpacity>
          <ThemedText type="sectionTitle">{formattedDate}</ThemedText>
          <TouchableOpacity onPress={onNextDay}>
            <ThemedIcon
              family="MaterialIcons"
              name="chevron-right"
              size={32}
              color={colors.primary}
            />
          </TouchableOpacity>
        </ThemedHStack>
        <ThemedBox className="border-b border-outline-50" />

        <View className="gap-1">
          <ThemedText type="label">Артикул</ThemedText>
          <ThemedInput>
            <ThemedInputField
              value={artikulFilter}
              onChangeText={onArtikulFilterChange}
              placeholder="Фільтр за артикулом"
              keyboardType="number-pad"
              maxLength={9}
            />
          </ThemedInput>
        </View>

        <View className="flex-row flex-wrap gap-2">
          {STATUS_FILTERS.map((chip) => (
            <FilterChip
              key={chip.value}
              label={chip.label}
              isActive={statusFilter === chip.value}
              onPress={() => onStatusFilterChange(chip.value)}
            />
          ))}
        </View>

        <SkladPreferenceToggle
          value={preference}
          onChange={(next) => {
            void setPreference(next);
          }}
        />

        {filteredAsks.length > 0 && (
          <ThemedHStack className="items-center justify-center">
            <ThemedText type="sectionTitle">{progressLabel}</ThemedText>
          </ThemedHStack>
        )}
      </View>

      <View style={{ opacity: isFetching ? 0.5 : 1 }}>
        <AsksList asks={filteredAsks} />
      </View>
    </ScrollView>
  );
}
