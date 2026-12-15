import { GlassCard } from "@/components/shared/glass-card";
import { ThemedBox, ThemedHStack, ThemedPressable } from "@/components/themed";
import { ArtImageLink } from "@/components/shared/art-image-link";
import { ThemedText } from "@/components/themed/themed-text";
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
    <GlassCard className="p-2">
      {/* Header with image, title and menu */}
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

      {/* Content with metrics */}
      <ThemedBox className="flex-row gap-2">
        <ThemedBox className="flex-1">
          <PosInfoItem icon="warehouse" value={skladName} />
        </ThemedBox>
        <ThemedBox className="flex-1">
          <PosInfoItem
            icon="box"
            iconFamily="Feather"
            value={pos.boxes || 0}
            isError={pos.boxes === 0}
          />
        </ThemedBox>
        <ThemedBox className="flex-1">
          <PosInfoItem
            icon="radio-button-unchecked"
            value={pos.quant || 0}
            isError={pos.quant === 0}
          />
        </ThemedBox>
      </ThemedBox>

      {isEmpty && onRemoveEmpty ? (
        <ThemedPressable
          onPress={onRemoveEmpty}
          className="mt-2 items-center rounded-md bg-rose-500/15 px-3 py-2"
        >
          <ThemedText type="default" className="text-sm text-rose-600">
            Прибрати порожню
          </ThemedText>
        </ThemedPressable>
      ) : null}
    </GlassCard>
  );
}
