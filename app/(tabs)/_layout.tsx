import { HapticTab } from "@/components/haptic-tab";
import { ThemedIcon } from "@/components/themed";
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
    const paddingBottom = insets.bottom + 14;
    const minHeight = 56 + insets.bottom;

    return Platform.select({
      ios: {
        position: "absolute" as const,
        backgroundColor: colors.card.bg,
        minHeight,
        paddingTop: 6,
        paddingBottom,
      },
      default: {
        backgroundColor: colors.card.bg,
        minHeight,
        paddingTop: 6,
        paddingBottom,
      },
    });
  }, [colors.card.bg, insets.bottom]);

  const screenOptions = useMemo(
    () => ({
      tabBarInactiveTintColor: colors.card.text,
      tabBarShowLabel: true,
      headerShown: false,
      tabBarButton: HapticTab,
      tabBarStyle,
      tabBarItemStyle: {
        minHeight: 52,
        paddingVertical: 6,
      },
      tabBarLabelStyle: {
        fontSize: 14,
        marginTop: 2,
      },
    }),
    [colors.card.text, tabBarStyle],
  );

  return (
    <ProtectedRoute>
      <Tabs screenOptions={screenOptions}>
        <Tabs.Screen
          name="index"
          options={{
            title: "Головна",
            tabBarLabel: "Головна",
            tabBarActiveTintColor: colors.iconColors.teal,
            tabBarIcon: ({ color }) => (
              <ThemedIcon
                family="MaterialIcons"
                name="home"
                size={28}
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
            tabBarActiveTintColor: colors.iconColors.sky,
            tabBarIcon: ({ color }) => (
              <ThemedIcon
                family="MaterialIcons"
                name="article"
                size={28}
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
            tabBarActiveTintColor: colors.iconColors.yellow,
            tabBarIcon: ({ color }) => (
              <ThemedIcon
                family="MaterialIcons"
                name="warehouse"
                size={28}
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
            tabBarActiveTintColor: colors.iconColors.purple,
            tabBarIcon: ({ color }) => (
              <ThemedIcon
                family="AntDesign"
                name="down-square"
                size={28}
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
