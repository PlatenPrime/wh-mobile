import type { Def } from "@/modules/defs/api/types/dto";
import { DefsContainerView } from "./DefsContainerView";

interface DefsContainerProps {
  defsData: Def;
  isStaleSnapshot?: boolean;
  isRefreshing?: boolean;
  onRefresh?: () => void;
}

export function DefsContainer({
  defsData,
  isStaleSnapshot,
  isRefreshing,
  onRefresh,
}: DefsContainerProps) {
  return (
    <DefsContainerView
      defsData={defsData}
      isStaleSnapshot={isStaleSnapshot}
      refreshing={isRefreshing}
      onRefresh={onRefresh}
    />
  );
}
