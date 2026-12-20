import { ArtImageLink } from "@/components/shared/art-image-link";
import {
  ThemedBox,
  ThemedCard,
  ThemedHStack,
  ThemedPressable,
} from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { LIST_CARD_PADDING_CLASS } from "@/constants/list-layout";
import type { IPos } from "@/modules/poses/api/types";
import { View } from "react-native";
import { PosInfoItem } from "./components/pos-info-item/PosInfoItem";

interface PosCardViewProps {
  pos: IPos;
  skladName: string;
  menu?: React.ReactNode;
  onRemoveEmpty?: () => void;
}

export function PosCardView({
  pos,
  skladName,
  menu,
  onRemoveEmpty,
}: PosCardViewProps) {
  const isEmpty = pos.quant === 0 && pos.boxes === 0;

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
          <PosInfoItem icon="warehouse" label="Склад" value={skladName} />
        </ThemedBox>
        <ThemedBox className="flex-1">
          <PosInfoItem
            icon="box"
            iconFamily="Feather"
            label="Коробки"
            value={pos.boxes || 0}
            isError={pos.boxes === 0}
          />
        </ThemedBox>
        <ThemedBox className="flex-1">
          <PosInfoItem
            icon="radio-button-unchecked"
            label="Кількість"
            value={pos.quant || 0}
            isError={pos.quant === 0}
          />
        </ThemedBox>
      </ThemedBox>

      {isEmpty && onRemoveEmpty ? (
        <ThemedPressable
          onPress={onRemoveEmpty}
          className="mt-2 items-center self-start rounded-2xl border border-error-500/50 bg-error-500/10 px-3 py-1.5"
        >
          <ThemedText type="button" className="text-error-600">
            Прибрати порожню
          </ThemedText>
        </ThemedPressable>
      ) : null}
    </ThemedCard>
  );
}
