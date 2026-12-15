"use client";
import React from "react";
import {
  Pressable as RNPressable,
  type PressableProps as RNPressableProps,
  type PressableStateCallbackType,
  StyleSheet,
} from "react-native";
import { tva, type VariantProps } from "@/lib/tv";
import { useTheme } from "@/providers/theme-provider";

const PRESSED_OPACITY = 0.7;

const pressableStyle = tva({
  base: "data-[focus-visible=true]:outline-none data-[focus-visible=true]:ring-indicator-info data-[focus-visible=true]:ring-2 data-[disabled=true]:opacity-40",
});

export type ThemedPressableProps = RNPressableProps &
  VariantProps<typeof pressableStyle> & {
    className?: string;
    lightColor?: string;
    darkColor?: string;
  };

const ThemedPressable = React.forwardRef<
  React.ComponentRef<typeof RNPressable>,
  ThemedPressableProps
>(function ThemedPressable(
  { className, style, lightColor, darkColor, ...props },
  ref,
) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const customStyle =
    lightColor || darkColor
      ? {
          backgroundColor: isDark
            ? darkColor || lightColor
            : lightColor || darkColor,
        }
      : undefined;

  const resolvedStyle = (state: PressableStateCallbackType) => {
    const pressedStyle = state.pressed ? { opacity: PRESSED_OPACITY } : null;
    const userStyle =
      typeof style === "function" ? style(state) : (style ?? null);

    return StyleSheet.flatten([customStyle, pressedStyle, userStyle]);
  };

  return (
    <RNPressable
      {...props}
      ref={ref}
      className={pressableStyle({
        class: className,
      })}
      style={resolvedStyle}
    />
  );
});

ThemedPressable.displayName = "ThemedPressable";
export { ThemedPressable, pressableStyle };
