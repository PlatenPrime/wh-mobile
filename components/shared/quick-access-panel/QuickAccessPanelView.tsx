import { GlassCard } from "@/components/shared/glass-card";
import {
  ThemedIcon,
  ThemedPressable,
  ThemedText,
  ThemedVStack,
} from "@/components/themed";
import type { IconFamily } from "@/components/types";
import { useThemeColors } from "@/hooks/use-theme-colors";
import Animated, { FadeInLeft } from "react-native-reanimated";
import type { QuickAccessTrigger } from "./types";

interface QuickAccessPanelViewProps {
  triggers: QuickAccessTrigger[];
}

export function QuickAccessPanelView({ triggers }: QuickAccessPanelViewProps) {
  const colors = useThemeColors();

  if (triggers.length === 0) {
    return null;
  }

  return (
    <GlassCard className="p-5">
      <ThemedVStack className="gap-4">
        <ThemedText type="sectionTitle" className="text-center">
          Панель швидкого доступу
        </ThemedText>
        <ThemedVStack className="gap-3">
          {triggers.map((trigger, index) => {
            return (
              <Animated.View
                key={trigger.id}
                entering={FadeInLeft.springify()
                  .damping(22)
                  .stiffness(280)
                  .delay(100 + index * 60)}
              >
                <ThemedPressable
                  onPress={trigger.onPress}
                  className="flex-row items-center rounded-2xl border border-info-400/50 bg-background-0/40 p-5"
                >
                  <ThemedIcon
                    family={
                      (trigger.iconFamily || "MaterialIcons") as IconFamily
                    }
                    name={trigger.icon}
                    size={24}
                    color={colors.primary}
                  />
                  <ThemedText type="cardTitle" className="ml-3 flex-1">
                    {trigger.title}
                  </ThemedText>
                </ThemedPressable>
              </Animated.View>
            );
          })}
        </ThemedVStack>
      </ThemedVStack>
    </GlassCard>
  );
}
