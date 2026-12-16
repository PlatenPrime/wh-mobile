import { asksKeys } from "@/modules/asks/api/hooks/queryKeys";
import { getAskById } from "@/modules/asks/api/services/queries/getAskById";
import type { AskDto } from "@/modules/asks/api/types/dto";
import { useQuery } from "@tanstack/react-query";

export interface UseAskQueryParams {
  id: string;
  enabled?: boolean;
}

export function useAskQuery({ id, enabled = true }: UseAskQueryParams) {
  return useQuery<AskDto | null>({
    queryKey: asksKeys.detail(id),
    queryFn: ({ signal }) => getAskById(id, signal),
    enabled: enabled && !!id,
    staleTime: 5 * 60 * 1000, // 5 минут
  });
}
