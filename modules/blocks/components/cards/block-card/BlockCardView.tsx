import {
  ThemedBox,
  ThemedCard,
  ThemedHStack,
  ThemedPressable,
  ThemedText,
} from "@/components/themed";
import { LIST_CARD_PADDING_CLASS } from "@/constants/list-layout";

interface BlockCardViewProps {
  title: string;
  order: number;
  segmentsCount: number;
  onPress: () => void;
}

export function BlockCardView({
  title,
  order,
  segmentsCount,
  onPress,
}: BlockCardViewProps) {
  return (
    <ThemedCard variant="outlined" className={LIST_CARD_PADDING_CLASS}>
      <ThemedPressable onPress={onPress}>
        <ThemedBox className="gap-2">
          <ThemedHStack className="items-center justify-between">
            <ThemedText type="title" className="flex-1 text-lg">
              {title}
            </ThemedText>
          </ThemedHStack>
          <ThemedBox className="gap-1">
            <ThemedHStack className="items-center justify-start gap-2">
              <ThemedText type="default" className="text-sm">
                Порядок:
              </ThemedText>
              <ThemedText type="default" className="text-sm">
                {order}
              </ThemedText>
            </ThemedHStack>

            <ThemedHStack className="items-center justify-start gap-2">
              <ThemedText type="default" className="text-sm">
                Сегментів:
              </ThemedText>
              <ThemedText type="default" className="text-sm">
                {segmentsCount}
              </ThemedText>
            </ThemedHStack>
          </ThemedBox>
        </ThemedBox>
      </ThemedPressable>
    </ThemedCard>
  );
}
