import type { ThemeColors } from "@/constants/theme";
import { useTheme } from "@/providers/theme-provider";

/**
 * Resolved semantic colors for the current appearance mode.
 * Snapshot is stable across renders until the theme switches.
 */
export function useThemeColors(): ThemeColors {
  return useTheme().colors;
}
