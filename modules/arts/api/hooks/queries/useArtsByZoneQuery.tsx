import { artsKeys } from "@/modules/arts/api/hooks/queryKeys";
import { getArtsByZone } from "@/modules/arts/api/services/queries/getArtsByZone";
import type { ArtsByZoneResult } from "@/modules/arts/api/types/dto";
import { useQuery } from "@tanstack/react-query";

export function useArtsByZoneQuery(zone?: string) {
  return useQuery<ArtsByZoneResult>({
    queryKey: artsKeys.byZone(zone ?? ""),
    queryFn: ({ signal }) => {
      if (!zone) throw new Error("zone is required");
      return getArtsByZone(zone, signal);
    },
    enabled: !!zone,
    staleTime: 5 * 60 * 1000,
  });
}
