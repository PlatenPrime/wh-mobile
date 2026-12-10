import { View } from "react-native";
import { ThemedText } from "@/components/themed/themed-text";
import { PageLayout } from "@/components/layout/page-layout";

export default function ArtsUpdateScreen() {
  return (
    <PageLayout title="Оновити артикули">
      <View className="flex-1 items-center justify-center p-4">
        <ThemedText type="title">Оновити артикули</ThemedText>
      </View>
    </PageLayout>
  );
}
