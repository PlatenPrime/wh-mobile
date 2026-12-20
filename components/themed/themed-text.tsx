import type { VariantProps } from "@/lib/tv";
import { isWeb, tva } from "@/lib/tv";
import { cn } from "@/lib/utils";
import {
  FONT_FAMILY,
  TEXT_ROLE_CLASS,
  TEXT_ROLE_FONT,
  type TextRole,
} from "@/constants/typography";
import { useTheme } from "@/providers/theme-provider";
import React from "react";
import type { TextProps as RNTextProps, TextStyle } from "react-native";
import { Text as RNText, StyleSheet } from "react-native";

const TRANSPARENT_BG: TextStyle = { backgroundColor: "transparent" };

const baseStyle = isWeb
  ? "tracking-sm my-0 bg-transparent border-0 box-border display-inline list-none margin-0 padding-0 position-relative text-start no-underline whitespace-pre-wrap word-wrap-break-word"
  : "bg-transparent";

const textStyle = tva({
  base: `text-typography-900 ${baseStyle}`,
  variants: {
    isTruncated: {
      true: "web:truncate",
    },
    bold: {
      true: "font-bold",
    },
    underline: {
      true: "underline",
    },
    strikeThrough: {
      true: "line-through",
    },
    size: {
      "2xs": "text-2xs",
      xs: "text-xs",
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
      xl: "text-xl",
      "2xl": "text-2xl",
      "3xl": "text-3xl",
      "4xl": "text-4xl",
      "5xl": "text-5xl",
      "6xl": "text-6xl",
    },
    sub: {
      true: "text-xs",
    },
    italic: {
      true: "italic",
    },
    highlight: {
      true: "bg-yellow-500",
    },
  },
});

export type ThemedTextProps = RNTextProps &
  VariantProps<typeof textStyle> & {
    lightColor?: string;
    darkColor?: string;
    type?: TextRole;
    className?: string;
    isTruncated?: boolean;
    bold?: boolean;
    underline?: boolean;
    strikeThrough?: boolean;
    size?:
      | "2xs"
      | "xs"
      | "sm"
      | "md"
      | "lg"
      | "xl"
      | "2xl"
      | "3xl"
      | "4xl"
      | "5xl"
      | "6xl";
    sub?: boolean;
    italic?: boolean;
    highlight?: boolean;
  };

function resolveFontFamily(type: TextRole | undefined, bold?: boolean): string {
  if (bold) {
    return FONT_FAMILY.bold;
  }
  if (type) {
    return TEXT_ROLE_FONT[type];
  }
  return FONT_FAMILY.regular;
}

const ThemedText = React.forwardRef<
  React.ComponentRef<typeof RNText>,
  ThemedTextProps
>(function ThemedText(
  {
    className,
    style,
    lightColor,
    darkColor,
    type,
    isTruncated,
    bold,
    underline,
    strikeThrough,
    size = "sm",
    sub,
    italic,
    highlight,
    ...props
  },
  ref,
) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const customStyle =
    lightColor || darkColor
      ? {
          color: isDark ? darkColor || lightColor : lightColor || darkColor,
        }
      : undefined;

  let finalClassName = className;
  if (type) {
    finalClassName = cn(
      TEXT_ROLE_CLASS[type] ?? TEXT_ROLE_CLASS.body,
      className,
    );
  } else {
    finalClassName = textStyle({
      isTruncated: isTruncated as boolean,
      bold: bold as boolean,
      underline: underline as boolean,
      strikeThrough: strikeThrough as boolean,
      size,
      sub: sub as boolean,
      italic: italic as boolean,
      highlight: highlight as boolean,
      class: className,
    });
  }

  return (
    <RNText
      className={finalClassName}
      style={StyleSheet.flatten([
        { fontFamily: resolveFontFamily(type, bold) },
        highlight ? null : TRANSPARENT_BG,
        customStyle,
        style,
      ])}
      {...props}
      ref={ref}
    />
  );
});

ThemedText.displayName = "ThemedText";

export { textStyle, ThemedText };
export type { TextRole };
