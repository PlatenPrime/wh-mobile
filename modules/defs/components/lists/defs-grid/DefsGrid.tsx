import type { Def } from "@/modules/defs/api/types/dto";
import type { DeficitFilter } from "@/modules/defs/components/elements/defs-stats/DefsStatsView";
import type { ReactNode } from "react";
import { DefsGridView } from "./DefsGridView";

interface DefsGridProps {
  defsData: Def;
  filter: DeficitFilter;
  listHeader?: ReactNode;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function DefsGrid({
  defsData,
  filter,
  listHeader,
  refreshing,
  onRefresh,
}: DefsGridProps) {
  return (
    <DefsGridView
      defsData={defsData}
      filter={filter}
      listHeader={listHeader}
      refreshing={refreshing}
      onRefresh={onRefresh}
    />
  );
}
