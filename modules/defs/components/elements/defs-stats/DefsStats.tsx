import { formatDateTime } from "@/modules/asks/utils/format-date";
import type { Def } from "@/modules/defs/api/types/dto";
import { getDeficitStatus } from "@/modules/defs/logic/get-deficit-status";
import { useMemo, useState } from "react";
import { DefsStatsView, type DeficitFilter } from "./DefsStatsView";

interface DefsStatsProps {
  defsData: Def;
  isStaleSnapshot?: boolean;
  isRefreshing?: boolean;
  onRefresh?: () => void;
  onFilterChange: (filter: DeficitFilter) => void;
}

export function DefsStats({
  defsData,
  isStaleSnapshot = false,
  isRefreshing = false,
  onRefresh,
  onFilterChange,
}: DefsStatsProps) {
  const [activeFilter, setActiveFilter] = useState<DeficitFilter>("all");
  const stats = useMemo(() => {
    const result = Object.values(defsData.result);

    const criticalFromStatus = result.filter(
      (item) => getDeficitStatus(item) === "critical",
    ).length;
    const limitedFromStatus = result.filter(
      (item) => getDeficitStatus(item) === "limited",
    ).length;

    return {
      deficits: defsData.total,
      critical: defsData.totalCriticalDefs || criticalFromStatus,
      nearLimit: defsData.totalLimitDefs || limitedFromStatus,
    };
  }, [defsData]);

  const calculatedAtLabel = useMemo(() => {
    const stamp = formatDateTime(defsData.calculatedAt);
    return isStaleSnapshot
      ? `Попередній знімок від ${stamp}`
      : `Знімок від ${stamp}`;
  }, [defsData.calculatedAt, isStaleSnapshot]);

  const handleFilterChange = (filter: DeficitFilter) => {
    setActiveFilter(filter);
    onFilterChange(filter);
  };

  return (
    <DefsStatsView
      stats={stats}
      calculatedAt={calculatedAtLabel}
      isStaleSnapshot={isStaleSnapshot}
      isRefreshing={isRefreshing}
      onRefresh={onRefresh}
      activeFilter={activeFilter}
      onFilterChange={handleFilterChange}
    />
  );
}
