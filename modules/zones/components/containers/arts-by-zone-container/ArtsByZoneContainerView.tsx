import { ThemedVStack, ThemedBox } from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import {
  LIST_ITEM_WRAPPER_CLASS,
  LIST_STACK_GAP_CLASS,
} from "@/constants/list-layout";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { ArtsGridCard } from "@/modules/arts/components/cards/arts-grid-card/ArtsGridCard";
import { toArtGridListItem } from "@/modules/arts/components/cards/arts-grid-card/types";
import { useMemo } from "react";

interface ArtsByZoneContainerViewProps {
  data: ArtDto[];
  total: number;
}

export function ArtsByZoneContainerView({
  data,
}: ArtsByZoneContainerViewProps) {
  const items = useMemo(() => data.map(toArtGridListItem), [data]);

  return (
    <ThemedVStack className={LIST_STACK_GAP_CLASS}>
      <ThemedText type="defaultSemiBold" className="text-center text-lg">
        Артикули
      </ThemedText>
      {items.length === 0 ? (
        <ThemedBox className="items-center justify-center py-8">
          <ThemedText type="default" className="text-center opacity-70">
            Немає артикулів
          </ThemedText>
        </ThemedBox>
      ) : (
        <ThemedVStack className={LIST_STACK_GAP_CLASS}>
          {items.map((item) => (
            <ThemedBox key={item.artikul} className={LIST_ITEM_WRAPPER_CLASS}>
              <ArtsGridCard item={item} />
            </ThemedBox>
          ))}
        </ThemedVStack>
      )}
    </ThemedVStack>
  );
}
