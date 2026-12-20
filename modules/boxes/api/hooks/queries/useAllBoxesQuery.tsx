import { boxesKeys } from "@/modules/boxes/api/hooks/queryKeys";
import { getAllBoxes } from "@/modules/boxes/api/services/queries/getAllBoxes";
import type { BoxDto } from "@/modules/boxes/api/types/dto";
import { useQuery } from "@tanstack/react-query";

export function useAllBoxesQuery() {
  return useQuery<BoxDto[]>({
    queryKey: boxesKeys.collection,
    queryFn: ({ signal }) => getAllBoxes({ signal }),
    staleTime: 5 * 60 * 1000,
  });
}
