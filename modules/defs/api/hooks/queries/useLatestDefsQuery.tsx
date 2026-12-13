import { useQuery } from "@tanstack/react-query";

import { shouldRetryQuery } from "@/lib/api/should-retry";
import type { Def } from "@/modules/defs/api/types/dto";
import { getLatestDefs } from "@/modules/defs/api/services/queries/getLatestDefs";

/** Max 1 retry (2 attempts) — defs/latest is expensive on slow networks. */
const DEFS_MAX_RETRIES = 1;

export function useLatestDefsQuery() {
  return useQuery<Def | null>({
    queryKey: ["defs", "latest"],
    queryFn: ({ signal }) => getLatestDefs(signal),
    staleTime: 5 * 60 * 1000,
    retry: (failureCount, error) =>
      failureCount < DEFS_MAX_RETRIES && shouldRetryQuery(failureCount, error),
  });
}
