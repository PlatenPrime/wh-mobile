import { SEARCH_DEBOUNCE_MS, useFlushableDebounce } from "@/hooks/useDebounce";
import { getZones } from "@/modules/zones/api/services/queries/getZones";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export interface UseZonesQueryParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: "title" | "bar" | "sector" | "createdAt";
  sortOrder?: "asc" | "desc";
  enabled?: boolean;
}

export function useZonesQuery({
  page,
  limit,
  search = "",
  sortBy = "title",
  sortOrder = "asc",
  enabled = true,
}: UseZonesQueryParams) {
  const { debounced: debouncedSearch, flush: flushSearch } =
    useFlushableDebounce(search, SEARCH_DEBOUNCE_MS);

  const query = useQuery({
    queryKey: [
      "zones",
      { page, limit, search: debouncedSearch, sortBy, sortOrder },
    ],
    queryFn: ({ signal }) =>
      getZones({
        page,
        limit,
        search: debouncedSearch,
        sortBy,
        sortOrder,
        signal,
      }),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 5 * 60 * 1000,
  });

  return { ...query, debouncedSearch, flushSearch };
}
