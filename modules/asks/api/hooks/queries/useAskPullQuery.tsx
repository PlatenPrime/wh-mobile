import { asksKeys } from "@/modules/asks/api/hooks/queryKeys";
import { getAskPull } from "@/modules/asks/api/services/queries/getAskPull";
import type { GetAskPullResponse } from "@/modules/asks/api/types/dto";
import { useQuery } from "@tanstack/react-query";

export interface UseAskPullQueryParams {
  id: string;
  enabled?: boolean;
}

export function useAskPullQuery({ id, enabled = true }: UseAskPullQueryParams) {
  return useQuery<GetAskPullResponse | null>({
    queryKey: asksKeys.pull(id),
    queryFn: ({ signal }) => getAskPull(id, signal),
    enabled: enabled && !!id,
    staleTime: 2 * 60 * 1000, // 2 минуты
  });
}
