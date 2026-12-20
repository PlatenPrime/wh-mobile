import { View } from "react-native";
import { EmptyView } from "@/components/empty-view/EmptyView";
import { LIST_STACK_GAP_CLASS } from "@/constants/list-layout";
import type { AskDto } from "@/modules/asks/api/types/dto";
import { AsksListCard } from "@/modules/asks/components/cards/asks-list-card/AsksListCard";

interface AsksListViewProps {
  asks: AskDto[];
}

export function AsksListView({ asks }: AsksListViewProps) {
  if (asks.length === 0) {
    return (
      <EmptyView
        compact
        title="Немає запитів"
        message="На цю дату запитів немає"
      />
    );
  }

  return (
    <View className={LIST_STACK_GAP_CLASS}>
      {asks.map((ask) => (
        <AsksListCard key={ask._id} ask={ask} />
      ))}
    </View>
  );
}
