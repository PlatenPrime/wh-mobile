import { PageLayout } from "@/components/layout/page-layout";
import { GlassCard } from "@/components/shared/glass-card";
import {
  ThemedIcon,
  ThemedPressable,
  ThemedScrollView,
  ThemedText,
  ThemedVStack,
} from "@/components/themed";
import { RoleType } from "@/constants/roles";
import { SemanticColors } from "@/constants/theme";
import { useAuth } from "@/modules/auth/api/hooks/useAuth";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import { FadeInDown } from "react-native-reanimated";

export default function WarehouseList() {
  const router = useRouter();
  const { hasRole } = useAuth();

  const navigationItems = useMemo(() => {
    const all = [
      {
        title: "Ряди",
        icon: "view-list",
        iconColor: SemanticColors.iconColors.teal,
        route: "rows",
        minRole: RoleType.USER,
      },
      {
        title: "Зони",
        icon: "location-on",
        iconColor: SemanticColors.iconColors.orange,
        route: "zones",
        minRole: RoleType.ADMIN,
      },
      {
        title: "Блоки",
        icon: "view-module",
        iconColor: SemanticColors.iconColors.yellow,
        route: "blocks",
        minRole: RoleType.ADMIN,
      },
    ];
    return all.filter((item) => hasRole(item.minRole));
  }, [hasRole]);

  const handleNavigation = (route: string) => {
    router.push(`/(tabs)/warehouse/${route}` as any);
  };

  return (
    <PageLayout title="Склад" useHeroGradient>
      <ThemedScrollView className="flex-1 px-4">
        <ThemedVStack className="gap-3 px-4 py-4">
          {navigationItems.map((item, index) => (
            <GlassCard
              key={item.route}
              entering={FadeInDown.springify()
                .damping(20)
                .stiffness(300)
                .delay(index * 50)}
            >
              <ThemedPressable
                onPress={() => handleNavigation(item.route)}
                className="flex-row items-center rounded-xl p-5"
              >
                <ThemedIcon
                  family="MaterialIcons"
                  name={item.icon as any}
                  size={24}
                  color={item.iconColor}
                />
                <ThemedText
                  type="defaultSemiBold"
                  className="ml-3 flex-1 text-base"
                >
                  {item.title}
                </ThemedText>
              </ThemedPressable>
            </GlassCard>
          ))}
        </ThemedVStack>
      </ThemedScrollView>
    </PageLayout>
  );
}
