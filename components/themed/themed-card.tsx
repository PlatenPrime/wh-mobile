import React from "react";
import { View, ViewProps, ViewStyle } from "react-native";
import type { VariantProps } from "@/lib/tv";
import { isWeb, tva } from "@/lib/tv";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/shared/glass-card";

const baseStyle = isWeb
  ? "flex flex-col relative z-0 box-border border-0 list-none min-w-0 min-h-0 items-stretch m-0 p-0 text-decoration-none"
  : "flex flex-col";

const cardStyle = tva({
  base: baseStyle,
  variants: {
    variant: {
      default: "rounded-2xl bg-background-0",
      outlined:
        "rounded-2xl border border-info-400/45 bg-background-0/85 shadow-glow",
      elevated: "rounded-2xl bg-background-0 shadow-md",
      glass: "",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface CardProps
  extends
    Omit<ViewProps, "style">,
    Omit<VariantProps<typeof cardStyle>, "variant"> {
  className?: string;
  variant?: "default" | "outlined" | "elevated" | "glass";
  style?: ViewStyle;
}

const ThemedCard = React.forwardRef<React.ComponentRef<typeof View>, CardProps>(
  function Card({ className, variant = "default", style, ...props }, ref) {
    if (variant === "glass") {
      return <GlassCard className={className} style={style} {...props} />;
    }
    return (
      <View
        ref={ref}
        {...props}
        style={style}
        className={cn(cardStyle({ variant }), className)}
      />
    );
  },
);

ThemedCard.displayName = "ThemedCard";

export { ThemedCard, cardStyle };
