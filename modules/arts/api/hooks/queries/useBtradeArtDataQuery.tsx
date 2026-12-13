import { artsKeys } from "@/modules/arts/api/hooks/queryKeys";
import { getBtradeArtDataByArtikul } from "@/modules/arts/api/services/queries/getBtradeArtDataByArtikul";
import type { BtradeArtInfoDto } from "@/modules/arts/api/types/dto";
import { useQuery } from "@tanstack/react-query";

export function useBtradeArtDataQuery(artikul: string | undefined) {
  return useQuery<BtradeArtInfoDto | null>({
    queryKey: artsKeys.btrade(artikul ?? ""),
    queryFn: async ({ signal }) => {
      if (!artikul) throw new Error("Artikul is missing");
      return getBtradeArtDataByArtikul(artikul, signal);
    },
    enabled: !!artikul,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
