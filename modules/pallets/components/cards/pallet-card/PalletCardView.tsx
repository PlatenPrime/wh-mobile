import { ThemedBox, ThemedHStack, ThemedVStack } from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { GlassCard } from "@/components/shared/glass-card";
import { cn } from "@/lib/utils";
import { Pressable, View } from "react-native";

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
    <Pressable onPress={onPress} className={compact ? "flex-1" : undefined}>
      <GlassCard
        className={cn(
          compact ? "p-3" : "p-4",
          isEmpty && "border-rose-500/40",
          isDef && !isEmpty && "border-amber-500/40",
          isDef && isEmpty && "border-rose-500/40",
        )}
      >
        <ThemedVStack className="gap-2">
          <ThemedHStack className="items-start justify-between gap-1">
            <ThemedText
              type="title"
              className={cn("flex-1", compact ? "text-base" : "text-lg")}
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
                <ThemedText type="default" className="text-xs text-rose-600">
                  порожня
                </ThemedText>
              </ThemedBox>
            )}
            {isDef && (
              <ThemedBox className="rounded-md bg-amber-500/15 px-2 py-1">
                <ThemedText type="default" className="text-xs text-amber-700">
                  дефіцит
                </ThemedText>
              </ThemedBox>
            )}
          </ThemedHStack>
        </ThemedVStack>
      </GlassCard>
    </Pressable>
  );
}
