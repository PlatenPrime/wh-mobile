import { SEARCH_DEBOUNCE_MS, useFlushableDebounce } from "@/hooks/useDebounce";
import { artsKeys } from "@/modules/arts/api/hooks/queryKeys";
import { getArtsByParams } from "@/modules/arts/api/services/queries/getArtsByParams";
import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";

export interface UseArtsInfiniteQueryParams {
  limit: number;
  search?: string;
  filters?: Record<string, string | number | boolean>;
  enabled?: boolean;
}

export function useArtsInfiniteQuery({
  limit,
  search = "",
  filters = {},
  enabled = true,
}: UseArtsInfiniteQueryParams) {
  const { debounced: debouncedSearch, flush: flushSearch } =
    useFlushableDebounce(search, SEARCH_DEBOUNCE_MS);

  const query = useInfiniteQuery({
    queryKey: artsKeys.infinite({
      limit,
      search: debouncedSearch,
      ...filters,
    }),
    queryFn: ({ pageParam = 1, signal }) =>
      getArtsByParams({
        page: pageParam,
        limit,
        search: debouncedSearch,
        filters,
        signal,
      }),
    getNextPageParam: (result) => {
      const nextPage = result.page + 1;
      return nextPage <= result.totalPages ? nextPage : undefined;
    },
    initialPageParam: 1,
    enabled,
    staleTime: 5 * 60 * 1000,
    placeholderData: keepPreviousData,
  });

  return { ...query, debouncedSearch, flushSearch };
}
