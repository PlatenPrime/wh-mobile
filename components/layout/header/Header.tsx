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
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Breadcrumbs, BREADCRUMB_ROW_HEIGHT } from "./Breadcrumbs";
import { HeaderActionsMenu } from "./HeaderActionsMenu";
import type { BreadcrumbItem } from "./types";

export const HEADER_BASE_HEIGHT = 56;

interface HeaderProps {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function Header({ title, breadcrumbs }: HeaderProps) {
  const { toggleSidebar } = useSidebar();
  const insets = useSafeAreaInsets();
  const iconColor = useIconColor();
  const hasBreadcrumbs = (breadcrumbs?.length ?? 0) > 0;
  const contentHeight =
    HEADER_BASE_HEIGHT + (hasBreadcrumbs ? BREADCRUMB_ROW_HEIGHT : 0);
  const headerHeight = contentHeight + insets.top;

  return (
    <ThemedBox
      className="absolute left-0 right-0 top-0 z-[1000] border-b border-outline-50 bg-background-0 shadow-sm"
      style={{
        paddingTop: insets.top,
        height: headerHeight,
      }}
    >
      <ThemedVStack className="flex-1 justify-center">
        <ThemedHStack className="items-center justify-between px-2 pt-2">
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

          <ThemedBox className="flex-1 items-center justify-center px-2">
            <ThemedText type="defaultSemiBold" className="text-center text-xl">
              {title}
            </ThemedText>
          </ThemedBox>

          <ThemedBox className="min-w-[40px] items-end">
            <HeaderActionsMenu />
          </ThemedBox>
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
