import { useTheme } from "@/providers/theme-provider";
import { cn } from "@/lib/utils";
import { BlurView } from "expo-blur";
import type { EntryOrExitLayoutType } from "react-native-reanimated";
import Animated from "react-native-reanimated";
import { Platform, View, type ViewProps, type ViewStyle } from "react-native";

const DEFAULT_INTENSITY = 50;
/** Matches Tailwind `rounded-2xl` — BlurView needs explicit radius for clipping. */
const CARD_BORDER_RADIUS = 16;

export interface GlassCardViewProps extends ViewProps {
  className?: string;
  intensity?: number;
  entering?: EntryOrExitLayoutType;
}

const baseCardClassName =
  "overflow-hidden rounded-2xl border border-outline-100/80 shadow-hard-2";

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
      ? "rgba(18, 18, 18, 0.55)"
      : "rgba(255, 255, 255, 0.55)",
  };

  // Padding/gap from callers (p-4, p-5, …) on inner View —
  // NativeWind padding on BlurView is ignored on native.
  // Root a11y / testID stay on the outer shell via ...rest.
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
            ? "rgba(18, 18, 18, 0.85)"
            : "rgba(255, 255, 255, 0.85)",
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
