import { HapticTab } from "@/components/haptic-tab";
import { ThemedIcon } from "@/components/themed";
import { FONT_FAMILY } from "@/constants/typography";
import { useTabPressHandler } from "@/hooks/use-tab-press-handler";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { ProtectedRoute } from "@/modules/auth/components/ProtectedRoute";
import { Tabs } from "expo-router";
import React, { useMemo } from "react";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabLayout() {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();

  const handleArtsTabPress = useTabPressHandler("arts");
  const handleWarehouseTabPress = useTabPressHandler("warehouse");
  const handleRefilingTabPress = useTabPressHandler("refiling");

  const tabBarStyle = useMemo(() => {
    const paddingBottom = Math.max(insets.bottom, 8);
    const minHeight = 68 + paddingBottom;

    return Platform.select({
      ios: {
        position: "absolute" as const,
        backgroundColor: colors.card.bg,
        borderTopColor: colors.card.border,
        minHeight,
        paddingTop: 8,
        paddingBottom,
      },
      default: {
        backgroundColor: colors.card.bg,
        borderTopColor: colors.card.border,
        minHeight,
        paddingTop: 8,
        paddingBottom,
      },
    });
  }, [colors.card.bg, colors.card.border, insets.bottom]);

  const screenOptions = useMemo(
    () => ({
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.text.icon,
      tabBarShowLabel: true,
      headerShown: false,
      tabBarButton: HapticTab,
      tabBarStyle,
      tabBarItemStyle: {
        minHeight: 52,
        paddingVertical: 0,
      },
      tabBarLabelStyle: {
        fontSize: 12,
        lineHeight: 16,
        height: 16,
        marginTop: 2,
        fontFamily: FONT_FAMILY.medium,
      },
      tabBarAllowFontScaling: false,
      tabBarHideOnKeyboard: true,
    }),
    [colors.primary, colors.text.icon, tabBarStyle],
  );

  return (
    <ProtectedRoute>
      <Tabs screenOptions={screenOptions}>
        <Tabs.Screen
          name="index"
          options={{
            title: "Головна",
            tabBarLabel: "Головна",
            tabBarIcon: ({ color }) => (
              <ThemedIcon
                family="MaterialIcons"
                name="home"
                size={24}
                color={typeof color === "string" ? color : undefined}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="arts"
          options={{
            title: "Артикули",
            tabBarLabel: "Артикули",
            tabBarIcon: ({ color }) => (
              <ThemedIcon
                family="MaterialIcons"
                name="article"
                size={24}
                color={typeof color === "string" ? color : undefined}
              />
            ),
          }}
          listeners={{
            tabPress: handleArtsTabPress,
          }}
        />
        <Tabs.Screen
          name="warehouse"
          options={{
            title: "Склад",
            tabBarLabel: "Склад",
            tabBarIcon: ({ color }) => (
              <ThemedIcon
                family="MaterialIcons"
                name="warehouse"
                size={24}
                color={typeof color === "string" ? color : undefined}
              />
            ),
          }}
          listeners={{
            tabPress: handleWarehouseTabPress,
          }}
        />
        <Tabs.Screen
          name="refiling"
          options={{
            title: "Поповнення",
            tabBarLabel: "Поповнення",
            tabBarIcon: ({ color }) => (
              <ThemedIcon
                family="MaterialIcons"
                name="inventory"
                size={24}
                color={typeof color === "string" ? color : undefined}
              />
            ),
          }}
          listeners={{
            tabPress: handleRefilingTabPress,
          }}
        />
      </Tabs>
    </ProtectedRoute>
  );
}
