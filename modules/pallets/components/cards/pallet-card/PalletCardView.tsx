import {
  ThemedBox,
  ThemedCard,
  ThemedHStack,
  ThemedPressable,
  ThemedVStack,
} from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { LIST_CARD_PADDING_CLASS } from "@/constants/list-layout";
import { cn } from "@/lib/utils";
import { View } from "react-native";

interface PalletCardViewProps {
  title: string;
  isEmpty: boolean;
  isDef: boolean;
  onPress: () => void;
  menu?: React.ReactNode;
  /** Compact cell for row grid (2 columns). */
  compact?: boolean;
}

export function PalletCardView({
  title,
  isEmpty,
  isDef,
  onPress,
  menu,
  compact = false,
}: PalletCardViewProps) {
  const hasBadges = isEmpty || isDef;

  return (
    <ThemedPressable
      onPress={onPress}
      className={compact ? "w-full flex-1" : undefined}
    >
      <ThemedCard
        variant="outlined"
        className={cn(
          compact ? "w-full flex-1 p-3" : LIST_CARD_PADDING_CLASS,
          isEmpty && "border-rose-500/40",
          isDef && !isEmpty && "border-amber-500/40",
          isDef && isEmpty && "border-rose-500/40",
        )}
      >
        <ThemedVStack className="gap-1.5">
          <ThemedHStack className="items-center justify-between gap-1">
            <ThemedText
              type="cardTitle"
              className="min-w-0 flex-1"
              numberOfLines={compact ? 2 : 1}
            >
              {title}
            </ThemedText>
            {hasBadges ? (
              <ThemedHStack className="items-center justify-end gap-1.5">
                {isEmpty && (
                  <ThemedBox className="rounded-2xl bg-error-500/15 px-2 py-0.5">
                    <ThemedText type="label" className="text-error-600">
                      порожня
                    </ThemedText>
                  </ThemedBox>
                )}
                {isDef && (
                  <ThemedBox className="rounded-2xl bg-warning-500/15 px-2 py-0.5">
                    <ThemedText type="label" className="text-warning-700">
                      аналіз
                    </ThemedText>
                  </ThemedBox>
                )}
              </ThemedHStack>
            ) : null}
            {menu ? <View>{menu}</View> : null}
          </ThemedHStack>
        </ThemedVStack>
      </ThemedCard>
    </ThemedPressable>
  );
}
