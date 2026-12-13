import { apiRequest } from "@/lib/api/http-client";
import type { PaginatedList } from "@/lib/api/paginated-list";
import { unwrapPaginated } from "@/lib/api/unwrap-paginated";
import type { ArtDto } from "@/modules/arts/api/types/dto";

export interface GetArtsParams {
  page: number;
  limit: number;
  search?: string;
  filters?: Record<string, string | number | boolean>;
  signal?: AbortSignal;
}

export const getArtsByParams = async ({
  page,
  limit,
  search = "",
  filters = {},
  signal,
}: GetArtsParams): Promise<PaginatedList<ArtDto>> => {
  const query = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    search,
    ...Object.fromEntries(
      Object.entries(filters).map(([k, v]) => [k, String(v)]),
    ),
  });

  const response = await apiRequest<unknown>(`arts?${query.toString()}`, {
    signal,
    errorMessage: "Failed to fetch arts",
  });
  return unwrapPaginated<ArtDto>(response);
};
