import { MetaRow } from "@/components/shared/meta-row";
import {
  ThemedBox,
  ThemedCard,
  ThemedHStack,
  ThemedPressable,
  ThemedText,
} from "@/components/themed";
import { LIST_CARD_PADDING_CLASS } from "@/constants/list-layout";

interface SegmentCardViewProps {
  title: string;
  order: number;
  sector: number;
  onPress: () => void;
}

export function SegmentCardView({
  title,
  order,
  sector,
  onPress,
}: SegmentCardViewProps) {
  return (
    <ThemedCard variant="outlined" className={LIST_CARD_PADDING_CLASS}>
      <ThemedPressable onPress={onPress}>
        <ThemedBox className="gap-2">
          <ThemedHStack className="items-center justify-between">
            <ThemedText type="cardTitle" className="flex-1">
              {title}
            </ThemedText>
          </ThemedHStack>
          <ThemedBox className="gap-1">
            <MetaRow label="Сегмент" value={order} />
            <MetaRow label="Сектор" value={sector} />
          </ThemedBox>
        </ThemedBox>
      </ThemedPressable>
    </ThemedCard>
  );
}
