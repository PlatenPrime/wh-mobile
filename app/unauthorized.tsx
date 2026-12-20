import { AuthAtmosphere } from "@/components/shared/auth-atmosphere";
import { ThemedButton, ThemedText } from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import { useRouter } from "expo-router";
import { View } from "react-native";

export default function UnauthorizedScreen() {
  const router = useRouter();

  return (
    <AuthAtmosphere>
      <View className="flex-1 items-center justify-center gap-6 p-6">
        <ThemedText type="display" className="mb-2 text-center">
          Неавторизований доступ
        </ThemedText>
        <ThemedText type="body" className="mb-4 text-center">
          Будь ласка, увійдіть в систему для доступу до цієї сторінки
        </ThemedText>
        <ThemedButton onPress={() => router.replace("/login")}>
          <ThemedText type="button" lightColor={SemanticColors.white}>
            Перейти до входу
          </ThemedText>
        </ThemedButton>
      </View>
    </AuthAtmosphere>
  );
}
