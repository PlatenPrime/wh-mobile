import { PlatformPressable } from "expo-router/react-navigation";
import * as Haptics from "expo-haptics";
import type { ComponentProps } from "react";
import { StyleSheet } from "react-native";

type HapticTabProps = ComponentProps<typeof PlatformPressable>;

const MIN_HIT_SLOP = { top: 8, bottom: 8, left: 4, right: 4 } as const;

export function HapticTab({
  style,
  hitSlop,
  onPressIn,
  ...props
}: HapticTabProps) {
  return (
    <PlatformPressable
      {...props}
      hitSlop={hitSlop ?? MIN_HIT_SLOP}
      pressOpacity={0.7}
      style={[styles.tab, style]}
      onPressIn={(ev) => {
        if (process.env.EXPO_OS === "ios") {
          void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        onPressIn?.(ev);
      }}
    />
  );
}

const styles = StyleSheet.create({
  tab: {
    minHeight: 52,
    paddingVertical: 6,
    justifyContent: "center",
    alignItems: "center",
  },
});
