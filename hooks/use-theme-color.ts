/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { useColorScheme } from "@/hooks/use-color-scheme";

// Цвета для обратной совместимости (соответствуют устаревшему Colors)
// Используйте Tailwind классы напрямую вместо этого хука
const themeColors = {
  light: {
    text: "#0C1728",
    background: "#F7FAFE",
    tint: "#1154D4",
    icon: "#567096",
    tabIconDefault: "#567096",
    tabIconSelected: "#1154D4",
  },
  dark: {
    text: "#E8EEF8",
    background: "#0C1728",
    tint: "#2F89FE",
    icon: "#8CAACE",
    tabIconDefault: "#8CAACE",
    tabIconSelected: "#2F89FE",
  },
} as const;

export type ThemeColorName = keyof typeof themeColors.light;

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: ThemeColorName,
) {
  const theme = useColorScheme() ?? "light";
  const colorFromProps = props[theme];

  if (colorFromProps) {
    return colorFromProps;
  } else {
    return themeColors[theme][colorName];
  }
}
