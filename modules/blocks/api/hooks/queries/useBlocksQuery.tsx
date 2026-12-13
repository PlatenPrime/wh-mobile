import { useQuery } from "@tanstack/react-query";
import { getBlocks } from "@/modules/blocks/api/services/queries/getBlocks";
import type { BlockDto } from "@/modules/blocks/api/types";

export function useBlocksQuery(enabled = true) {
  return useQuery<BlockDto[] | null>({
    queryKey: ["blocks"],
    queryFn: ({ signal }) => getBlocks(signal),
    enabled,
    staleTime: 5 * 60 * 1000,
  });
}
