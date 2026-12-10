import {
  ThemedButton,
  ThemedText as ThemedTextButton,
} from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { ThemedView } from "@/components/themed/themed-view";
import { useAskQuery } from "@/modules/asks/api/hooks/queries/useAskQuery";
import type { AskDto } from "@/modules/asks/api/types/dto";
import type { ComponentType } from "react";

interface AskFetcherProps {
  id: string;
  ContainerComponent: ComponentType<{
    askData: AskDto;
    refreshing?: boolean;
    onRefresh?: () => void;
  }>;
  SkeletonComponent: ComponentType;
}

export function AskFetcher({
  id,
  ContainerComponent,
  SkeletonComponent,
}: AskFetcherProps) {
  const askQuery = useAskQuery({ id });
  const askResponse = askQuery.data;

  if (askQuery.isLoading) {
    return <SkeletonComponent />;
  }

  if (askQuery.error) {
    return (
      <ThemedView className="flex-1 items-center justify-center p-4">
        <ThemedText type="default" className="mb-4 text-center">
          Помилка завантаження запиту
        </ThemedText>
        <ThemedText
          type="default"
          className="mb-4 text-center text-xs opacity-70"
        >
          Не вдалося завантажити запит
        </ThemedText>
        <ThemedButton onPress={() => askQuery.refetch()} variant="outline">
          <ThemedTextButton>Спробувати ще раз</ThemedTextButton>
        </ThemedButton>
      </ThemedView>
    );
  }

  if (!askResponse || !askResponse.exists) {
    return (
      <ThemedView className="flex-1 items-center justify-center p-4">
        <ThemedText type="default" className="mb-4 text-center">
          Запит не знайдено
        </ThemedText>
        <ThemedText
          type="default"
          className="mb-4 text-center text-xs opacity-70"
        >
          Запит з таким ID не існує або був видалений
        </ThemedText>
        <ThemedButton onPress={() => askQuery.refetch()} variant="outline">
          <ThemedTextButton>Спробувати ще раз</ThemedTextButton>
        </ThemedButton>
      </ThemedView>
    );
  }

  return (
    <ContainerComponent
      askData={askResponse.data!}
      refreshing={askQuery.isRefetching}
      onRefresh={() => void askQuery.refetch()}
    />
  );
}
