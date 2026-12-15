import { View } from "react-native";
import { LIST_STACK_GAP_CLASS } from "@/constants/list-layout";
import type { Def } from "@/modules/defs/api/types/dto";
import { DefCard } from "@/modules/defs/components/cards/def-card/DefCard";
import type { DeficitFilter } from "@/modules/defs/components/elements/defs-stats/DefsStatsView";
import { getDeficitStatus } from "@/modules/defs/logic/get-deficit-status";
import { DefsGridEmpty } from "./DefsGridEmpty";

interface DefsGridViewProps {
  defsData: Def;
  filter: DeficitFilter;
}

export function DefsGridView({ defsData, filter }: DefsGridViewProps) {
  const filteredDeficits = Object.entries(defsData.result).filter(
    ([_, defItem]) => {
      if (filter === "all") return true;
      const status = getDeficitStatus(defItem);
      return status === filter;
    },
  );

  if (filteredDeficits.length === 0) {
    return <DefsGridEmpty />;
  }

  return (
    <View className={LIST_STACK_GAP_CLASS}>
      {filteredDeficits.map(([artikul, defItem]) => (
        <DefCard key={artikul} artikul={artikul} defItem={defItem} />
      ))}
    </View>
  );
}
