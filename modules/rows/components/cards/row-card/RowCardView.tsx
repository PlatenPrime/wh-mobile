import {
  ThemedBox,
  ThemedCard,
  ThemedHStack,
  ThemedPressable,
  ThemedText,
} from "@/components/themed";
import { LIST_CARD_PADDING_CLASS } from "@/constants/list-layout";
import { View } from "react-native";

interface RowCardViewProps {
  title: string;
  onPress: () => void;
  menu?: React.ReactNode;
}

export function RowCardView({ title, onPress, menu }: RowCardViewProps) {
  return (
    <ThemedCard variant="outlined" className={LIST_CARD_PADDING_CLASS}>
      <ThemedHStack className="items-center justify-between gap-2">
        <ThemedPressable onPress={onPress} className="min-w-0 flex-1">
          <ThemedBox className="min-w-0 gap-0.5 p-2">
            <ThemedText type="cardTitle" numberOfLines={1}>
              {title}
            </ThemedText>
            {/* <ThemedText type="bodyStrong">{palletCount} палет</ThemedText> */}
          </ThemedBox>
        </ThemedPressable>
        {menu ? <View>{menu}</View> : null}
      </ThemedHStack>
    </ThemedCard>
  );
}
