import { ThemedHStack, ThemedPressable, ThemedText } from "@/components/themed";
import { useRouter, type Href } from "expo-router";
import { Fragment } from "react";
import { ScrollView } from "react-native";
import type { BreadcrumbItem } from "./types";

export const BREADCRUMB_ROW_HEIGHT = 28;

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const router = useRouter();

  if (items.length === 0) {
    return null;
  }

  const navigate = (href: Href) => {
    // Prefer dismissTo so ancestor list screens stay mounted and keep scroll.
    router.dismissTo(href);
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="items-center justify-center px-2"
      className="max-w-full"
      style={{ maxHeight: BREADCRUMB_ROW_HEIGHT }}
    >
      <ThemedHStack className="items-center justify-center gap-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const canNavigate = !isLast && item.href != null;

          return (
            <Fragment key={`${item.label}-${index}`}>
              {index > 0 ? (
                <ThemedText type="label" className="text-typography-700">
                  ›
                </ThemedText>
              ) : null}
              {canNavigate ? (
                <ThemedPressable
                  onPress={() => navigate(item.href!)}
                  hitSlop={6}
                >
                  <ThemedText
                    type="label"
                    className="text-info-700"
                    numberOfLines={1}
                  >
                    {item.label}
                  </ThemedText>
                </ThemedPressable>
              ) : (
                <ThemedText
                  type="label"
                  className="text-typography-900"
                  numberOfLines={1}
                >
                  {item.label}
                </ThemedText>
              )}
            </Fragment>
          );
        })}
      </ThemedHStack>
    </ScrollView>
  );
}
