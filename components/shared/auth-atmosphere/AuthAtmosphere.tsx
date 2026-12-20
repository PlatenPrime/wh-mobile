import { HeroGradient } from "@/components/shared/hero-gradient";
import { PageBackground } from "@/components/shared/page-background";
import type { ReactNode } from "react";
import { View } from "react-native";

interface AuthAtmosphereProps {
  children: ReactNode;
}

/** Shared navy/ice canvas for login, register, and access walls. */
export function AuthAtmosphere({ children }: AuthAtmosphereProps) {
  return (
    <View className="flex-1 bg-background-50">
      <PageBackground />
      <HeroGradient />
      <View className="z-10 flex-1">{children}</View>
    </View>
  );
}
