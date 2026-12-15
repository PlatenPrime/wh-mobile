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
  sector?: string;
  isEmpty: boolean;
  isDef: boolean;
  onPress: () => void;
  menu?: React.ReactNode;
  iconColor: string;
  /** Compact cell for row grid (2 columns). */
  compact?: boolean;
}

export function PalletCardView({
  title,
  sector,
  isEmpty,
  isDef,
  onPress,
  menu,
  compact = false,
}: PalletCardViewProps) {
  return (
    <ThemedPressable
      onPress={onPress}
      className={compact ? "h-full w-full flex-1" : undefined}
    >
      <ThemedCard
        variant="outlined"
        className={cn(
          LIST_CARD_PADDING_CLASS,
          compact && "h-full w-full flex-1",
          isEmpty && "border-rose-500/40",
          isDef && !isEmpty && "border-amber-500/40",
          isDef && isEmpty && "border-rose-500/40",
        )}
      >
        <ThemedVStack className="gap-2">
          <ThemedHStack className="items-start justify-between gap-1">
            <ThemedText
              type={compact ? "defaultSemiBold" : "title"}
              className={cn(
                "flex-1",
                compact ? "text-sm leading-5" : "text-lg",
              )}
              numberOfLines={compact ? 2 : 1}
            >
              {title}
            </ThemedText>
            {menu && <View>{menu}</View>}
          </ThemedHStack>

          {sector ? (
            <ThemedText type="default" className="text-xs opacity-70">
              Сектор: {sector}
            </ThemedText>
          ) : null}

          <ThemedHStack className="flex-wrap items-center gap-1.5">
            {isEmpty && (
              <ThemedBox className="rounded-md bg-rose-500/15 px-2 py-1">
                <ThemedText
                  type="default"
                  className="text-xs text-rose-600 dark:text-rose-400"
                >
                  порожня
                </ThemedText>
              </ThemedBox>
            )}
            {isDef && (
              <ThemedBox className="rounded-md bg-amber-500/15 px-2 py-1">
                <ThemedText
                  type="default"
                  className="text-xs text-amber-700 dark:text-amber-400"
                >
                  дефіцит
                </ThemedText>
              </ThemedBox>
            )}
          </ThemedHStack>
        </ThemedVStack>
      </ThemedCard>
    </ThemedPressable>
  );
}
