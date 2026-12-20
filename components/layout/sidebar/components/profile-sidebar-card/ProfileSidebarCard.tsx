import { ThemedButton, ThemedIcon } from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { SemanticColors } from "@/constants/theme";
import { useAuth } from "@/modules/auth/api/hooks/useAuth";
import React from "react";
import { Image, View } from "react-native";

interface ProfileSidebarCardProps {
  handleLogout: () => void;
  isLoading: boolean;
}

export function ProfileSidebarCard({
  handleLogout,
  isLoading,
}: ProfileSidebarCardProps) {
  const { user } = useAuth();

  if (isLoading || !user) {
    return null;
  }

  return (
    <View className="mt-auto border-t border-outline-100 p-4">
      <View className="flex-col items-center gap-2">
        {user.photo && (
          <Image
            source={{ uri: user.photo }}
            className="h-12 w-12 rounded-full"
            style={{ width: 96, height: 96, borderRadius: 48 }}
          />
        )}
        <ThemedText type="cardTitle">{user.fullname}</ThemedText>
        <ThemedText type="caption">@{user.username}</ThemedText>
        <ThemedButton
          variant="outline"
          onPress={handleLogout}
          className="mt-2 w-full border-error-500/60"
        >
          <ThemedIcon
            family="MaterialIcons"
            name="logout"
            size={20}
            color={SemanticColors.destructive}
          />
          <ThemedText type="button" className="text-error-600">
            Вийти
          </ThemedText>
        </ThemedButton>
      </View>
    </View>
  );
}
