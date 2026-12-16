import { asksKeys } from "@/modules/asks/api/hooks/queryKeys";
import { getAsksPulls } from "@/modules/asks/api/services/queries/getAsksPulls";
import type { GetAsksPullsResponse } from "@/modules/asks/api/types/dto";
import { useQuery } from "@tanstack/react-query";

export function useAsksPullsQuery(enabled = true) {
  return useQuery<GetAsksPullsResponse>({
    queryKey: asksKeys.pulls(),
    queryFn: ({ signal }) => getAsksPulls(signal),
    enabled,
    staleTime: 2 * 60 * 1000, // 2 минуты
  });
}
