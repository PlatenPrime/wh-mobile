import { useDebounce } from "@/hooks/useDebounce";
import { asksKeys } from "@/modules/asks/api/hooks/queryKeys";
import { getAsksByDate } from "@/modules/asks/api/services/queries/getAsksByDate";
import type { GetAsksByDateResponse } from "@/modules/asks/api/types/dto";
import { useQuery } from "@tanstack/react-query";

export interface UseAsksByDateQueryParams {
  date: string;
  enabled?: boolean;
}

export function useAsksByDateQuery({
  date,
  enabled = true,
}: UseAsksByDateQueryParams) {
  const debouncedDate = useDebounce(date, 300);

  return useQuery<GetAsksByDateResponse>({
    queryKey: asksKeys.byDate(debouncedDate),
    queryFn: ({ signal }) =>
      getAsksByDate({
        date: debouncedDate,
        signal,
      }),
    enabled: enabled && !!debouncedDate,
    staleTime: 2 * 60 * 1000, // 2 минуты
  });
}
