import type { Def } from "@/modules/defs/api/types/dto";
import { DefsStats } from "@/modules/defs/components/elements/defs-stats/DefsStats";
import type { DeficitFilter } from "@/modules/defs/components/elements/defs-stats/DefsStatsView";
import { DefsGrid } from "@/modules/defs/components/lists/defs-grid/DefsGrid";
import { useState } from "react";
import { RefreshControl, ScrollView, View } from "react-native";

interface DefsContainerViewProps {
  defsData: Def;
  isStaleSnapshot?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function DefsContainerView({
  defsData,
  isStaleSnapshot = false,
  refreshing = false,
  onRefresh,
}: DefsContainerViewProps) {
  const [activeFilter, setActiveFilter] = useState<DeficitFilter>("all");

  return (
    <ScrollView
      className="flex-1"
      contentContainerClassName="gap-2 p-2"
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
    >
      <View className="gap-2">
        <DefsStats
          defsData={defsData}
          isStaleSnapshot={isStaleSnapshot}
          isRefreshing={refreshing}
          onRefresh={onRefresh}
          onFilterChange={setActiveFilter}
        />
        <DefsGrid defsData={defsData} filter={activeFilter} />
      </View>
    </ScrollView>
  );
}
