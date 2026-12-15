import { SectorHint } from "@/components/shared/sector-hint/SectorHint";
import {
  ThemedBox,
  ThemedCard,
  ThemedHStack,
  ThemedPressable,
  ThemedText,
} from "@/components/themed";
import { LIST_CARD_PADDING_CLASS } from "@/constants/list-layout";
import { View } from "react-native";

interface ZoneCardViewProps {
  title: string;
  bar: number;
  sector: number;
  onPress?: () => void;
  menu?: React.ReactNode;
}

export function ZoneCardView({
  title,
  bar,
  sector,
  onPress,
  menu,
}: ZoneCardViewProps) {
  return (
    <ThemedCard variant="outlined" className={LIST_CARD_PADDING_CLASS}>
      <ThemedHStack className="items-center justify-between">
        <ThemedPressable onPress={onPress} className="flex-1">
          <ThemedBox className="min-w-0 flex-1 gap-2">
            <ThemedText type="title" className="text-xl">
              {title}
            </ThemedText>
            <ThemedBox className="gap-1">
              <ThemedText
                type="default"
                className="text-sm text-typography-500"
              >
                Штрихкод зони: {bar}
              </ThemedText>
              <SectorHint sector={sector} />
            </ThemedBox>
          </ThemedBox>
        </ThemedPressable>
        {menu && <View>{menu}</View>}
      </ThemedHStack>
    </ThemedCard>
  );
}
