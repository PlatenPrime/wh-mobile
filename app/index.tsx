import { AuthAtmosphere } from "@/components/shared/auth-atmosphere";
import { ThemedText } from "@/components/themed";
import { useAuth } from "@/modules/auth/api/hooks/useAuth";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

export default function IndexScreen() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Ждем завершения проверки авторизации
    if (isLoading) {
      return;
    }

    // Если пользователь не авторизован - редирект на логин
    if (!user || !isAuthenticated) {
      router.replace("/login");
      return;
    }

    // Если авторизован - редирект на tabs
    if (user && isAuthenticated) {
      router.replace("/(tabs)");
    }
  }, [user, isLoading, isAuthenticated, router]);

  // Показываем загрузку во время проверки
  if (isLoading) {
    return (
      <AuthAtmosphere>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" />
          <ThemedText type="caption" className="mt-4">
            Завантаження...
          </ThemedText>
        </View>
      </AuthAtmosphere>
    );
  }

  // Показываем пустой экран, редирект произойдет через useEffect
  return (
    <AuthAtmosphere>
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </View>
    </AuthAtmosphere>
  );
}
