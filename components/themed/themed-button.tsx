import { tva } from "@/lib/tv";
import { useTheme } from "@/providers/theme-provider";
import React from "react";
import {
  Pressable,
  type PressableProps,
  type PressableStateCallbackType,
  type StyleProp,
  type ViewStyle,
} from "react-native";

const buttonVariants = tva({
  base: "inline-flex items-center justify-center gap-2 rounded-2xl font-medium transition-all disabled:pointer-events-none disabled:opacity-50 web:outline-none web:focus-visible:ring-2 web:focus-visible:ring-ring/50",
  variants: {
    variant: {
      default:
        "bg-primary-500 text-typography-0 data-[hover=true]:bg-primary-600 data-[active=true]:bg-primary-700",
      destructive:
        "bg-error-500 text-typography-0 data-[hover=true]:bg-error-600 data-[active=true]:bg-error-700",
      outline:
        "border border-outline-50 bg-transparent data-[hover=true]:bg-background-50 data-[active=true]:bg-background-100",
      secondary:
        "bg-secondary-500 text-typography-0 data-[hover=true]:bg-secondary-600 data-[active=true]:bg-secondary-700",
      ghost:
        "bg-transparent data-[hover=true]:bg-background-50 data-[active=true]:bg-background-100",
      link: "text-primary-500 underline-offset-4 data-[hover=true]:underline",
      create:
        "bg-success-500 text-typography-0 data-[hover=true]:bg-success-600 data-[active=true]:bg-success-700",
      delete:
        "bg-error-500 text-typography-0 data-[hover=true]:bg-error-600 data-[active=true]:bg-error-700",
      confirm:
        "bg-info-500 text-typography-0 data-[hover=true]:bg-info-600 data-[active=true]:bg-info-700",
    },
    size: {
      default: "min-h-11 px-4 py-2.5",
      sm: "min-h-9 px-3 py-2 gap-1.5",
      lg: "min-h-12 px-5 py-3",
      icon: "h-11 w-11",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export interface ThemedButtonProps extends Omit<PressableProps, "onPress"> {
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | "create"
    | "delete"
    | "confirm";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
  lightColor?: string;
  darkColor?: string;
  /** Widened for RHF handleSubmit + RN Pressable event type mismatch (RN 0.88 / TS 6). */
  onPress?: (...args: any[]) => any;
}

export const ThemedButton = React.forwardRef<
  React.ComponentRef<typeof Pressable>,
  ThemedButtonProps
>(
  (
    {
      className,
      variant = "default",
      size = "default",
      lightColor,
      darkColor,
      style,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme === "dark";
    const isDisabled = disabled === true;

    // Используем кастомные цвета только если они предоставлены
    const customStyle =
      lightColor || darkColor
        ? {
            backgroundColor: isDark
              ? darkColor || lightColor
              : lightColor || darkColor,
          }
        : undefined;

    // Handle style prop which can be a function or StyleProp
    const combinedStyle:
      | StyleProp<ViewStyle>
      | ((state: PressableStateCallbackType) => StyleProp<ViewStyle>) =
      customStyle
        ? typeof style === "function"
          ? (state) => [customStyle, style(state)]
          : [customStyle, style]
        : style;

    return (
      <Pressable
        ref={ref}
        accessibilityRole="button"
        className={buttonVariants({ variant, size, class: className })}
        style={combinedStyle}
        {...props}
        disabled={isDisabled}
        pointerEvents={isDisabled ? "none" : "auto"}
      >
        {children}
      </Pressable>
    );
  },
);

ThemedButton.displayName = "ThemedButton";
