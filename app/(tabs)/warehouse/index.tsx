import { EmptyView } from "@/components/empty-view/EmptyView";
import { PageLayout } from "@/components/layout/page-layout";
import { GlassCard } from "@/components/shared/glass-card";
import {
  ThemedIcon,
  ThemedPressable,
  ThemedScrollView,
  ThemedText,
  ThemedVStack,
} from "@/components/themed";
import { getRoleLabel, ROLE_HIERARCHY, RoleType } from "@/constants/roles";
import { SemanticColors } from "@/constants/theme";
import { useAuth } from "@/modules/auth/api/hooks/useAuth";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import { FadeInDown } from "react-native-reanimated";

const WAREHOUSE_NAV_ITEMS = [
  {
    title: "Ряди",
    icon: "view-list",
    iconColor: SemanticColors.iconColors.teal,
    href: "/(tabs)/warehouse/rows" as const,
    minRole: RoleType.USER,
  },
  {
    title: "Зони",
    icon: "location-on",
    iconColor: SemanticColors.iconColors.orange,
    href: "/(tabs)/warehouse/zones" as const,
    minRole: RoleType.ADMIN,
  },
  {
    title: "Блоки",
    icon: "view-module",
    iconColor: SemanticColors.iconColors.yellow,
    href: "/(tabs)/warehouse/blocks" as const,
    minRole: RoleType.ADMIN,
  },
] as const;

function getLowestRequiredRole(roles: readonly RoleType[]): RoleType {
  if (roles.length === 0) {
    return RoleType.USER;
  }

  return roles.reduce((lowest, role) =>
    ROLE_HIERARCHY[role] < ROLE_HIERARCHY[lowest] ? role : lowest,
  );
}

export default function WarehouseList() {
  const router = useRouter();
  const { hasRole } = useAuth();

  const navigationItems = useMemo(
    () => WAREHOUSE_NAV_ITEMS.filter((item) => hasRole(item.minRole)),
    [hasRole],
  );

  const minRoleForAny = useMemo(
    () =>
      getLowestRequiredRole(WAREHOUSE_NAV_ITEMS.map((item) => item.minRole)),
    [],
  );

  return (
    <PageLayout title="Склад" useHeroGradient>
      {navigationItems.length === 0 ? (
        <EmptyView
          title="Немає доступних розділів"
          message={`Для перегляду складу потрібна роль не нижче ${getRoleLabel(minRoleForAny)}.`}
        />
      ) : (
        <ThemedScrollView className="flex-1 px-4">
          <ThemedVStack className="gap-3 px-4 py-4">
            {navigationItems.map((item, index) => (
              <GlassCard
                key={item.href}
                entering={FadeInDown.springify()
                  .damping(20)
                  .stiffness(300)
                  .delay(index * 50)}
              >
                <ThemedPressable
                  onPress={() => router.push(item.href)}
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
      )}
    </PageLayout>
  );
}
