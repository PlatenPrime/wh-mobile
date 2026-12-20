import { ArtImageLink } from "@/components/shared/art-image-link";
import { ThemedBox, ThemedCard, ThemedHStack } from "@/components/themed";
import { LIST_CARD_PADDING_CLASS } from "@/constants/list-layout";
import type { IPos } from "@/modules/poses/api/types";
import { View } from "react-native";
import { PosInfoItem } from "./components/pos-info-item/PosInfoItem";

interface PosCardViewProps {
  pos: IPos;
  skladName: string;
  menu?: React.ReactNode;
}

export function PosCardView({ pos, skladName, menu }: PosCardViewProps) {
  return (
    <ThemedCard variant="outlined" className={LIST_CARD_PADDING_CLASS}>
      <ThemedHStack className="mb-2 items-start justify-between">
        <ThemedBox className="flex-1">
          <ArtImageLink
            artikul={pos.artikul}
            nameukr={pos.nameukr}
            link={`/(tabs)/arts/${pos.artikul}`}
          />
        </ThemedBox>
        {menu && <View>{menu}</View>}
      </ThemedHStack>

      <ThemedBox className="flex-row gap-2">
        <ThemedBox className="flex-1">
          <PosInfoItem
            icon="warehouse"
            value={skladName}
            accessibilityLabel="Склад"
          />
        </ThemedBox>
        <ThemedBox className="flex-1">
          <PosInfoItem
            icon="box"
            iconFamily="Feather"
            value={pos.boxes || 0}
            isError={pos.boxes === 0}
            accessibilityLabel="Коробки"
          />
        </ThemedBox>
        <ThemedBox className="flex-1">
          <PosInfoItem
            icon="radio-button-unchecked"
            value={pos.quant || 0}
            isError={pos.quant === 0}
            accessibilityLabel="Кількість"
          />
        </ThemedBox>
      </ThemedBox>
    </ThemedCard>
  );
}
