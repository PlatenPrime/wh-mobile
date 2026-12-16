import type { Def } from "@/modules/defs/api/types/dto";
import { DefsStats } from "@/modules/defs/components/elements/defs-stats/DefsStats";
import type { DeficitFilter } from "@/modules/defs/components/elements/defs-stats/DefsStatsView";
import { DefsGrid } from "@/modules/defs/components/lists/defs-grid/DefsGrid";
import { useCallback, useMemo, useState } from "react";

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

  const handleFilterChange = useCallback((filter: DeficitFilter) => {
    setActiveFilter(filter);
  }, []);

  const listHeader = useMemo(
    () => (
      <DefsStats
        defsData={defsData}
        isStaleSnapshot={isStaleSnapshot}
        isRefreshing={refreshing}
        onRefresh={onRefresh}
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
      />
    ),
    [
      activeFilter,
      defsData,
      handleFilterChange,
      isStaleSnapshot,
      onRefresh,
      refreshing,
    ],
  );

  return (
    <DefsGrid
      defsData={defsData}
      filter={activeFilter}
      listHeader={listHeader}
      refreshing={refreshing}
      onRefresh={onRefresh}
    />
  );
}
