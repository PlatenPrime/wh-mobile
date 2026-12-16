import { artsKeys } from "@/modules/arts/api/hooks/queryKeys";
import { getOneArtByArtikul } from "@/modules/arts/api/services/queries/getOneArtByArtikul";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ArtsGridCardView } from "./ArtsGridCardView";
import type { ArtGridListItem } from "./types";

const DETAIL_STALE_TIME_MS = 5 * 60 * 1000;

interface GridCardProps {
  item: ArtGridListItem;
}

export function ArtsGridCard({ item }: GridCardProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isModalVisible, setIsModalVisible] = useState(false);

  const nameukr =
    item.nameukr.length > 50
      ? item.nameukr.slice(10, 47) + "..."
      : item.nameukr.slice(10);

  const handlePressIn = useCallback(() => {
    void queryClient.prefetchQuery({
      queryKey: artsKeys.detail(item.artikul),
      queryFn: ({ signal }) => getOneArtByArtikul(item.artikul, signal),
      staleTime: DETAIL_STALE_TIME_MS,
    });
  }, [item.artikul, queryClient]);

  const handlePress = useCallback(() => {
    router.push(`/(tabs)/arts/${item.artikul}` as any);
  }, [item.artikul, router]);

  const handleImagePress = useCallback(() => {
    setIsModalVisible(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalVisible(false);
  }, []);

  return (
    <ArtsGridCardView
      artikul={item.artikul}
      nameukr={nameukr}
      bar={item.bar}
      onPress={handlePress}
      onPressIn={handlePressIn}
      isModalVisible={isModalVisible}
      onImagePress={handleImagePress}
      onCloseModal={handleCloseModal}
    />
  );
}
