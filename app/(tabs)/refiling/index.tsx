import { PageLayout } from "@/components/layout/page-layout";
import { GlassCard } from "@/components/shared/glass-card";
import {
  ThemedIcon,
  ThemedPressable,
  ThemedScrollView,
  ThemedText,
  ThemedVStack,
} from "@/components/themed";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { useRouter } from "expo-router";
import { FadeInDown } from "react-native-reanimated";

export default function RefilingList() {
  const router = useRouter();
  const colors = useThemeColors();

  const navigationItems = [
    {
      title: "Запити",
      icon: "help-outline",
      route: "asks",
    },
    {
      title: "Дефіцити",
      icon: "warning",
      route: "defs",
    },
    {
      title: "Зняття",
      icon: "arrow-downward",
      route: "pulls",
    },
  ];

  const handleNavigation = (route: string) => {
    router.push(`/(tabs)/refiling/${route}` as any);
  };

  return (
    <PageLayout title="Поповнення">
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
                className="flex-row items-center p-5"
              >
                <ThemedIcon
                  family="MaterialIcons"
                  name={item.icon as any}
                  size={24}
                  color={colors.primary}
                />
                <ThemedText type="cardTitle" className="ml-3 flex-1">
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
