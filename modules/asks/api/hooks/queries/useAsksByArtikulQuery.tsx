import { useDebounce } from "@/hooks/useDebounce";
import { asksKeys } from "@/modules/asks/api/hooks/queryKeys";
import { getAsksByArtikul } from "@/modules/asks/api/services/queries/getAsksByArtikul";
import type { GetAsksByArtikulResponse } from "@/modules/asks/api/types/dto";
import { useQuery } from "@tanstack/react-query";

export interface UseAsksByArtikulQueryParams {
  artikul: string;
  enabled?: boolean;
}

export function useAsksByArtikulQuery({
  artikul,
  enabled = true,
}: UseAsksByArtikulQueryParams) {
  const debouncedArtikul = useDebounce(artikul, 300);

  return useQuery<GetAsksByArtikulResponse>({
    queryKey: asksKeys.byArtikul(debouncedArtikul),
    queryFn: ({ signal }) =>
      getAsksByArtikul({
        artikul: debouncedArtikul,
        signal,
      }),
    enabled: enabled && !!debouncedArtikul,
    staleTime: 2 * 60 * 1000, // 2 минуты
  });
}
