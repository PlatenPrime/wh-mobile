import {
  FlatList,
  type FlatListProps,
  type FlatList as FlatListType,
} from "react-native";
import {
  forwardRef,
  type ForwardedRef,
  type ReactElement,
  type Ref,
} from "react";

import { useTheme } from "@/providers/theme-provider";
import { tva, type VariantProps } from "@/lib/tv";
import { cn } from "@/lib/utils";

const flatListStyle = tva({
  base: "",
});

export type ThemedFlatListProps<ItemT> = FlatListProps<ItemT> &
  VariantProps<typeof flatListStyle> & {
    lightColor?: string;
    darkColor?: string;
    className?: string;
  };

export { flatListStyle };

function ThemedFlatListInner<ItemT = unknown>(
  {
    style,
    lightColor,
    darkColor,
    className,
    ...otherProps
  }: ThemedFlatListProps<ItemT>,
  ref: ForwardedRef<FlatListType<ItemT>>,
) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  // Используем кастомные цвета только если они предоставлены
  const customStyle =
    lightColor || darkColor
      ? {
          backgroundColor: isDark
            ? darkColor || lightColor
            : lightColor || darkColor,
        }
      : undefined;

  return (
    <FlatList
      ref={ref}
      className={cn(flatListStyle(), className)}
      style={customStyle ? [customStyle, style] : style}
      {...otherProps}
    />
  );
}

export const ThemedFlatList = forwardRef(ThemedFlatListInner) as <
  ItemT = unknown,
>(
  props: ThemedFlatListProps<ItemT> & {
    ref?: Ref<FlatListType<ItemT>>;
  },
) => ReactElement | null;
