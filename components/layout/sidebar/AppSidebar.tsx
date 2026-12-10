import { ModeToggle } from "@/components/shared/mode-toggle/mode-toggle";
import { ThemedIcon } from "@/components/themed";
import { useAuth } from "@/modules/auth/api/hooks/useAuth";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ProfileSidebarCard } from "./components/profile-sidebar-card/ProfileSidebarCard";
import { useSidebar } from "./SidebarProvider";

export function AppSidebar() {
  const router = useRouter();
  const { isOpen, setIsOpen } = useSidebar();
  const insets = useSafeAreaInsets();
  const { logout, isLoading } = useAuth();

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    router.replace("/login");
  };

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <Pressable
        className="absolute inset-0 z-[998] bg-black/50"
        onPress={() => setIsOpen(false)}
      />
      <View
        className="absolute bottom-0 left-0 z-[999] w-[280px] bg-background-0 shadow-lg"
        style={{
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          top: 0,
        }}
      >
        <View className="flex-row items-center justify-end border-b border-black/10 p-4">
          <TouchableOpacity
            onPress={() => setIsOpen(false)}
            className="rounded-full p-2 active:bg-black/10 dark:active:bg-white/10"
            activeOpacity={0.7}
          >
            <ThemedIcon
              family="MaterialIcons"
              name="close"
              size={24}
              lightColor="#11181C"
              darkColor="#E5E5E5"
            />
          </TouchableOpacity>
        </View>

        <View className="flex-1 justify-end">
          <View className="px-4 py-4">
            <ModeToggle />
          </View>
          <ProfileSidebarCard
            handleLogout={handleLogout}
            isLoading={isLoading}
          />
        </View>
      </View>
    </>
  );
}
