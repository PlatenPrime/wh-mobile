import { useSidebar } from "@/components/layout/sidebar/SidebarProvider";
import {
  ThemedBox,
  ThemedHStack,
  ThemedIcon,
  ThemedPressable,
  ThemedVStack,
} from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { useIconColor } from "@/hooks/use-icon-color";
import { usePathname, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Breadcrumbs, BREADCRUMB_ROW_HEIGHT } from "./Breadcrumbs";
import { HeaderActionsMenu } from "./HeaderActionsMenu";
import type { BreadcrumbItem } from "./types";

export const HEADER_BASE_HEIGHT = 56;

const TAB_ROOT_PATHS = new Set(["/", "/arts", "/warehouse", "/refiling"]);

interface HeaderProps {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
}

function isTabRootPath(pathname: string): boolean {
  return TAB_ROOT_PATHS.has(pathname);
}

export function Header({ title, breadcrumbs }: HeaderProps) {
  const { toggleSidebar } = useSidebar();
  const insets = useSafeAreaInsets();
  const iconColor = useIconColor();
  const router = useRouter();
  const pathname = usePathname();
  const hasBreadcrumbs = (breadcrumbs?.length ?? 0) > 0;
  const showBack = hasBreadcrumbs || !isTabRootPath(pathname);
  const contentHeight =
    HEADER_BASE_HEIGHT + (hasBreadcrumbs ? BREADCRUMB_ROW_HEIGHT : 0);
  const headerHeight = contentHeight + insets.top;

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    const parentHref = [...(breadcrumbs ?? [])]
      .reverse()
      .find((item) => item.href != null)?.href;

    if (parentHref) {
      router.dismissTo(parentHref);
    }
  };

  return (
    <ThemedBox
      className="absolute left-0 right-0 top-0 z-[1000] border-b border-info-400/40 bg-background-0/90"
      style={{
        paddingTop: insets.top,
        height: headerHeight,
      }}
    >
      <ThemedVStack className="flex-1 justify-center">
        <ThemedHStack className="items-center justify-between px-2 pt-2">
          {showBack ? (
            <ThemedPressable
              onPress={handleBack}
              accessibilityRole="button"
              accessibilityLabel="Назад"
              className="min-w-[40px] p-2"
            >
              <ThemedIcon
                family="MaterialIcons"
                name="arrow-back"
                size={24}
                color={iconColor}
              />
            </ThemedPressable>
          ) : (
            <ThemedPressable
              onPress={toggleSidebar}
              accessibilityRole="button"
              accessibilityLabel="Відкрити меню"
              className="min-w-[40px] p-2"
            >
              <ThemedIcon
                family="MaterialIcons"
                name="menu"
                size={24}
                color={iconColor}
              />
            </ThemedPressable>
          )}

          <ThemedBox className="flex-1 items-center justify-center px-2">
            <ThemedText type="screenTitle" className="text-center">
              {title}
            </ThemedText>
          </ThemedBox>

          <ThemedHStack className="min-w-[40px] items-center justify-end">
            {showBack ? (
              <ThemedPressable
                onPress={toggleSidebar}
                accessibilityRole="button"
                accessibilityLabel="Відкрити меню"
                className="p-2"
              >
                <ThemedIcon
                  family="MaterialIcons"
                  name="menu"
                  size={24}
                  color={iconColor}
                />
              </ThemedPressable>
            ) : null}
            <HeaderActionsMenu />
          </ThemedHStack>
        </ThemedHStack>

        {hasBreadcrumbs ? (
          <ThemedBox
            className="items-center justify-center px-2 pb-1"
            style={{ height: BREADCRUMB_ROW_HEIGHT }}
          >
            <Breadcrumbs items={breadcrumbs!} />
          </ThemedBox>
        ) : null}
      </ThemedVStack>
    </ThemedBox>
  );
}
