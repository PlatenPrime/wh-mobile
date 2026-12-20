import { useThemeValue } from "@/hooks/use-theme-value";
import { LinearGradient } from "expo-linear-gradient";
import { type ViewStyle } from "react-native";

const DEFAULT_HEIGHT = 160;

const GRADIENT_LIGHT = [
  "rgba(47, 137, 254, 0.18)",
  "rgba(104, 189, 255, 0.10)",
  "transparent",
] as const;

const GRADIENT_DARK = [
  "rgba(47, 137, 254, 0.28)",
  "rgba(104, 189, 255, 0.12)",
  "transparent",
] as const;

export interface HeroGradientProps {
  height?: number;
  style?: ViewStyle;
}

export function HeroGradient({
  height = DEFAULT_HEIGHT,
  style,
}: HeroGradientProps) {
  const theme = useThemeValue();
  const colors = theme === "dark" ? GRADIENT_DARK : GRADIENT_LIGHT;

  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={[
        {
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height,
          zIndex: 0,
        },
        style,
      ]}
      pointerEvents="none"
    />
  );
}
