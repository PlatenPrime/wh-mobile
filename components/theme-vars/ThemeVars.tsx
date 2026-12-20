import { config } from "@/constants/color-config";
import { cn } from "@/lib/utils";
import { useTheme } from "@/providers/theme-provider";
import type { ReactNode } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";

interface ThemeVarsProps {
  children: ReactNode;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Re-applies NativeWind CSS variables for portal trees (RN Modal),
 * which render outside the root themed View in `app/_layout.tsx`.
 */
export function ThemeVars({ children, className, style }: ThemeVarsProps) {
  const { resolvedTheme } = useTheme();
  const themeMode = resolvedTheme === "dark" ? "dark" : "light";

  return (
    <View
      className={cn(resolvedTheme === "dark" ? "dark" : "", className)}
      style={[config[themeMode], style]}
    >
      {children}
    </View>
  );
}
