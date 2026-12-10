import { Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { ThemedView } from "@/components/themed/themed-view";
import { ThemedText } from "@/components/themed/themed-text";

export default function UnauthorizedScreen() {
  const router = useRouter();

  return (
    <ThemedView className="flex-1 items-center justify-center gap-6 p-6">
      <ThemedText type="title" className="mb-2 text-center">
        Неавторизований доступ
      </ThemedText>
      <ThemedText type="subtitle" className="mb-4 text-center">
        Будь ласка, увійдіть в систему для доступу до цієї сторінки
      </ThemedText>
      <Pressable
        className="rounded-lg bg-primary-500 px-6 py-3"
        onPress={() => router.replace("/login")}
      >
        <Text className="text-base font-semibold text-white">
          Перейти до входу
        </Text>
      </Pressable>
    </ThemedView>
  );
}
