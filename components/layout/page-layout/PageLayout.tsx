import {
  Header,
  HEADER_BASE_HEIGHT,
  HeaderActionsProvider,
} from "@/components/layout/header";
import { BREADCRUMB_ROW_HEIGHT } from "@/components/layout/header/Breadcrumbs";
import type { BreadcrumbItem } from "@/components/layout/header/types";
import { OfflineBanner } from "@/components/offline-banner";
import { HeroGradient } from "@/components/shared/hero-gradient";
import { PageBackground } from "@/components/shared/page-background";
import { ThemedBox } from "@/components/themed";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { View } from "react-native";

interface PageLayoutProps {
  title: string;
  children: React.ReactNode;
  useHeroGradient?: boolean;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageLayout({
  title,
  children,
  useHeroGradient = true,
  breadcrumbs,
}: PageLayoutProps) {
  const insets = useSafeAreaInsets();
  const hasBreadcrumbs = (breadcrumbs?.length ?? 0) > 0;
  const headerHeight =
    HEADER_BASE_HEIGHT +
    (hasBreadcrumbs ? BREADCRUMB_ROW_HEIGHT : 0) +
    insets.top;

  return (
    <HeaderActionsProvider>
      <View className="flex-1 bg-background-50">
        <PageBackground />
        <Header title={title} breadcrumbs={breadcrumbs} />
        <ThemedBox className="flex-1" style={{ paddingTop: headerHeight }}>
          <OfflineBanner />
          {useHeroGradient ? (
            <View className="flex-1">
              <HeroGradient />
              {children}
            </View>
          ) : (
            children
          )}
        </ThemedBox>
      </View>
    </HeaderActionsProvider>
  );
}
