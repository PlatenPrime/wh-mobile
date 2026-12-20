import { SemanticColors } from "@/constants/theme";
import { useTheme } from "@/providers/theme-provider";
import { cn } from "@/lib/utils";
import { BlurView } from "expo-blur";
import type { EntryOrExitLayoutType } from "react-native-reanimated";
import Animated from "react-native-reanimated";
import { Platform, View, type ViewProps, type ViewStyle } from "react-native";

const DEFAULT_INTENSITY = 42;
/** Matches Tailwind `rounded-2xl` — BlurView needs explicit radius for clipping. */
const CARD_BORDER_RADIUS = 20;

export interface GlassCardViewProps extends ViewProps {
  className?: string;
  intensity?: number;
  entering?: EntryOrExitLayoutType;
}

const baseCardClassName =
  "overflow-hidden rounded-[20px] border border-info-400/70 shadow-glow";

const glowStyle: ViewStyle = {
  shadowColor: SemanticColors.glow.shadow,
  shadowOffset: { width: 0, height: 0 },
  shadowOpacity: 0.45,
  shadowRadius: 12,
  elevation: 8,
};

function GlassCardInner({
  children,
  className,
  intensity = DEFAULT_INTENSITY,
  style,
  ...rest
}: Omit<GlassCardViewProps, "entering">) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const tint = isDark ? "dark" : "light";

  const surfaceStyle: ViewStyle = {
    overflow: "hidden",
    borderRadius: CARD_BORDER_RADIUS,
    backgroundColor: isDark
      ? "rgba(12, 23, 40, 0.72)"
      : "rgba(247, 250, 254, 0.78)",
    ...glowStyle,
  };

  const content = (
    <View className={cn("w-full", className)} style={style}>
      {children}
    </View>
  );

  if (Platform.OS === "web") {
    return (
      <View
        className={baseCardClassName}
        style={{
          backgroundColor: isDark
            ? "rgba(12, 23, 40, 0.88)"
            : "rgba(247, 250, 254, 0.9)",
          ...glowStyle,
        }}
        {...rest}
      >
        {content}
      </View>
    );
  }

  return (
    <BlurView
      intensity={intensity}
      tint={tint}
      className={baseCardClassName}
      style={surfaceStyle}
      {...rest}
    >
      {content}
    </BlurView>
  );
}

export function GlassCardView({
  children,
  entering,
  ...rest
}: GlassCardViewProps) {
  const inner = <GlassCardInner {...rest}>{children}</GlassCardInner>;

  if (entering) {
    return <Animated.View entering={entering}>{inner}</Animated.View>;
  }

  return inner;
}
