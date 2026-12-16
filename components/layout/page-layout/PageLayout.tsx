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
import { ThemedView } from "@/components/themed/themed-view";
import { useThemeValue } from "@/hooks/use-theme-value";
import { cn } from "@/lib/utils";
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
  useHeroGradient = false,
  breadcrumbs,
}: PageLayoutProps) {
  const insets = useSafeAreaInsets();
  const hasBreadcrumbs = (breadcrumbs?.length ?? 0) > 0;
  const headerHeight =
    HEADER_BASE_HEIGHT +
    (hasBreadcrumbs ? BREADCRUMB_ROW_HEIGHT : 0) +
    insets.top;
  const theme = useThemeValue();

  return (
    <HeaderActionsProvider>
      <ThemedView
        className={cn(
          "flex-1",
          theme === "dark" ? "bg-neutral-950" : "bg-neutral-100",
        )}
      >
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
      </ThemedView>
    </HeaderActionsProvider>
  );
}
