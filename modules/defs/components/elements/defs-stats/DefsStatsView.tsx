import { ThemedButton } from "@/components/themed/themed-button";
import { ThemedText } from "@/components/themed/themed-text";
import { ThemedView } from "@/components/themed/themed-view";
import { ActivityIndicator, TouchableOpacity, View } from "react-native";

export type DeficitFilter = "all" | "critical" | "limited";

const LEGEND_ITEMS = [
  {
    key: "critical",
    label: "Критичний",
    detail: "на вітрині пусто або мінус",
    dotClass: "bg-error-500",
  },
  {
    key: "limited",
    label: "В ліміті",
    detail: "на вітрині ще є, але краще поповнити",
    dotClass: "bg-warning-500",
  },
] as const;

interface DefsStatsViewProps {
  stats: {
    deficits: number;
    critical: number;
    nearLimit: number;
  };
  calculatedAt: string;
  isStaleSnapshot?: boolean;
  isRefreshing?: boolean;
  onRefresh?: () => void;
  activeFilter: DeficitFilter;
  onFilterChange: (filter: DeficitFilter) => void;
}

export function DefsStatsView({
  stats,
  calculatedAt,
  isStaleSnapshot = false,
  isRefreshing = false,
  onRefresh,
  activeFilter,
  onFilterChange,
}: DefsStatsViewProps) {
  const getCardClass = (filter: DeficitFilter) => {
    const isActive = activeFilter === filter;
    if (!isActive) {
      return "border-outline-100 bg-background-0";
    }

    switch (filter) {
      case "all":
        return "border-primary-500 bg-primary-500/15";
      case "critical":
        return "border-error-500 bg-error-500/15";
      case "limited":
        return "border-warning-500 bg-warning-500/15";
    }
  };

  const getValueClass = (filter: DeficitFilter) => {
    switch (filter) {
      case "all":
        return "text-primary-600";
      case "critical":
        return "text-error-600";
      case "limited":
        return "text-warning-600";
    }
  };

  const renderCard = (filter: DeficitFilter, label: string, value: number) => {
    return (
      <TouchableOpacity
        key={filter}
        activeOpacity={0.7}
        onPress={() => onFilterChange(filter)}
        className="flex-1"
      >
        <ThemedView
          className={`flex-row justify-between rounded-2xl border p-2 ${getCardClass(filter)}`}
        >
          <ThemedText type="label">{label}</ThemedText>
          <ThemedText type="bodyStrong" className={getValueClass(filter)}>
            {value}
          </ThemedText>
        </ThemedView>
      </TouchableOpacity>
    );
  };

  return (
    <View className="gap-2">
      <View className="flex-row items-center justify-between gap-2">
        <ThemedText
          type="caption"
          className={`min-w-0 flex-1 ${isStaleSnapshot ? "text-warning-600" : ""}`}
        >
          {calculatedAt}
        </ThemedText>
        {onRefresh ? (
          <ThemedButton
            variant="outline"
            size="sm"
            onPress={onRefresh}
            disabled={isRefreshing}
            className="px-3"
          >
            {isRefreshing ? (
              <ActivityIndicator size="small" />
            ) : (
              <ThemedText type="button">Оновити</ThemedText>
            )}
          </ThemedButton>
        ) : null}
      </View>

      <View className="gap-1 rounded-2xl border border-outline-100 bg-background-0/80 px-2 py-1.5">
        {LEGEND_ITEMS.map((item) => (
          <View key={item.key} className="flex-row items-center gap-2">
            <View className={`h-2 w-2 rounded-full ${item.dotClass}`} />
            <ThemedText type="caption">
              <ThemedText type="label">{item.label}</ThemedText>
              {" — "}
              {item.detail}
            </ThemedText>
          </View>
        ))}
      </View>

      <View className="flex-row gap-2">
        {renderCard("all", "Дефіцитів:", stats.deficits)}
        {renderCard("critical", "Критичних:", stats.critical)}
        {renderCard("limited", "В ліміті:", stats.nearLimit)}
      </View>
    </View>
  );
}
