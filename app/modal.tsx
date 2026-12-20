import { Link } from "expo-router";
import { ThemedText } from "@/components/themed/themed-text";
import { ThemedView } from "@/components/themed/themed-view";

export default function ModalScreen() {
  return (
    <ThemedView className="flex-1 items-center justify-center p-5">
      <ThemedText type="cardTitle">Модальне вікно</ThemedText>
      <Link href="/" dismissTo className="mt-4 py-4">
        <ThemedText type="link">На головну</ThemedText>
      </Link>
    </ThemedView>
  );
}
