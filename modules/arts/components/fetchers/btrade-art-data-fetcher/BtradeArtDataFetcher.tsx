import { ThemedText } from "@/components/themed/themed-text";
import { ThemedView } from "@/components/themed/themed-view";
import { useBtradeArtDataQuery } from "@/modules/arts/api/hooks/queries/useBtradeArtDataQuery";
import type { BtradeArtInfoDto } from "@/modules/arts/api/types/dto";
import { BtradeArtDataContainer } from "@/modules/arts/components/containers/btrade-art-data-container/BtradeArtDataContainer";
import { BtradeArtDataSkeleton } from "@/modules/arts/components/containers/btrade-art-data-container/BtradeArtDataSkeleton";
import type { ComponentType } from "react";

export interface BtradeArtDataContainerProps {
  artikul: string;
  exists: boolean;
  message: string;
  data: BtradeArtInfoDto | null;
  onRetry: () => void;
}

interface BtradeArtDataFetcherProps {
  artikul: string | undefined;
  ContainerComponent?: ComponentType<BtradeArtDataContainerProps>;
  SkeletonComponent?: ComponentType;
}

export function BtradeArtDataFetcher({
  artikul,
  ContainerComponent = BtradeArtDataContainer,
  SkeletonComponent = BtradeArtDataSkeleton,
}: BtradeArtDataFetcherProps) {
  const {
    data: btradeArtResponse,
    isLoading,
    error,
    refetch,
  } = useBtradeArtDataQuery(artikul);

  if (!artikul) {
    return (
      <ThemedView className="p-3">
        <ThemedText type="default" className="text-center text-sm opacity-70">
          Артикул не передан для завантаження даних
        </ThemedText>
      </ThemedView>
    );
  }

  if (isLoading) return <SkeletonComponent />;

  if (error) {
    return (
      <ThemedView className="p-3">
        <ThemedText type="defaultSemiBold" className="mb-1 text-center">
          Помилка завантаження даних з sharik.ua
        </ThemedText>
        <ThemedText type="default" className="text-center text-xs opacity-70">
          {error instanceof Error
            ? error.message
            : "Не вдалося завантажити дані з sharik.ua"}
        </ThemedText>
      </ThemedView>
    );
  }

  if (!btradeArtResponse) {
    return (
      <ThemedView className="p-3">
        <ThemedText type="default" className="text-center text-xs opacity-70">
          Немає даних для відображення
        </ThemedText>
      </ThemedView>
    );
  }

  const containerProps: BtradeArtDataContainerProps = {
    artikul,
    exists: btradeArtResponse.exists,
    message: btradeArtResponse.message,
    data: btradeArtResponse.data,
    onRetry: () => {
      void refetch();
    },
  };

  return <ContainerComponent {...containerProps} />;
}
