import { artsKeys } from "@/modules/arts/api/hooks/queryKeys";
import { getOneArtByArtikul } from "@/modules/arts/api/services/queries/getOneArtByArtikul";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { useQuery } from "@tanstack/react-query";

export function useOneArtQuery(artikul?: string) {
  return useQuery<ArtDto | null>({
    queryKey: artsKeys.detail(artikul ?? ""),
    queryFn: ({ signal }) => {
      if (!artikul) throw new Error("Artikul is missing in URL");
      return getOneArtByArtikul(artikul, signal);
    },
    enabled: !!artikul,
    staleTime: 5 * 60 * 1000, // 5 минут
    // Art identity lookup must not reuse another artikul's card after reset
    // or when the next box barcode is unknown.
    placeholderData: () => undefined,
  });
}
