import { AuthAtmosphere } from "@/components/shared/auth-atmosphere";
import { ThemedButton, ThemedText } from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import { useRouter } from "expo-router";
import { View } from "react-native";

export default function ForbiddenScreen() {
  const router = useRouter();

  return (
    <AuthAtmosphere>
      <View className="flex-1 items-center justify-center gap-6 p-6">
        <ThemedText type="display" className="mb-2 text-center">
          Доступ заборонено
        </ThemedText>
        <ThemedText type="body" className="mb-4 text-center">
          У вас недостатньо прав для доступу до цієї сторінки
        </ThemedText>
        <ThemedButton onPress={() => router.replace("/")}>
          <ThemedText type="button" lightColor={SemanticColors.white}>
            На головну
          </ThemedText>
        </ThemedButton>
      </View>
    </AuthAtmosphere>
  );
}
