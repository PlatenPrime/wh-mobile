import { HapticTab } from "@/components/haptic-tab";
import { ThemedIcon } from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import { useTabPressHandler } from "@/hooks/use-tab-press-handler";
import { ProtectedRoute } from "@/modules/auth/components/ProtectedRoute";
import { useTheme } from "@/providers/theme-provider";
import { Tabs } from "expo-router";
import React from "react";
import { Platform } from "react-native";

export default function TabLayout() {
  const { resolvedTheme } = useTheme();
  const themeMode = resolvedTheme === "dark" ? "dark" : "light";

  const handleArtsTabPress = useTabPressHandler("arts");
  const handleWarehouseTabPress = useTabPressHandler("warehouse");
  const handleRefilingTabPress = useTabPressHandler("refiling");

  const tabBarStyle = Platform.select({
    ios: {
      position: "absolute" as const,
      backgroundColor: SemanticColors.card.bg[themeMode],
      minHeight: 64,
      paddingTop: 4,
      paddingBottom: 8,
    },
    default: {
      backgroundColor: SemanticColors.card.bg[themeMode],
      minHeight: 60,
      paddingTop: 4,
      paddingBottom: 6,
    },
  });

  return (
    <ProtectedRoute>
      <Tabs
        screenOptions={{
          tabBarInactiveTintColor: SemanticColors.card.text[themeMode],
          tabBarShowLabel: true,
          headerShown: false,
          tabBarButton: HapticTab,
          tabBarStyle,
          tabBarItemStyle: {
            minHeight: 52,
            paddingVertical: 4,
          },
          tabBarLabelStyle: {
            fontSize: 14,
            marginTop: 2,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Головна",
            tabBarLabel: "Головна",
            tabBarActiveTintColor: SemanticColors.iconColors.teal,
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
            tabBarActiveTintColor: SemanticColors.iconColors.sky,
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
            tabBarActiveTintColor: SemanticColors.iconColors.yellow,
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
            tabBarActiveTintColor: SemanticColors.iconColors.purple,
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
