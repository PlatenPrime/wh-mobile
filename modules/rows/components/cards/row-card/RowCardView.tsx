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
      <ThemedHStack className="items-center justify-between">
        <ThemedPressable onPress={onPress} className="flex-1">
          <ThemedBox className="min-w-0 flex-1 items-center justify-center">
            <ThemedText type="title" className="text-xl">
              {title}
            </ThemedText>
          </ThemedBox>
        </ThemedPressable>
        {menu && <View>{menu}</View>}
      </ThemedHStack>
    </ThemedCard>
  );
}
