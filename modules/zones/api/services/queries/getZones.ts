import { apiRequest } from "@/lib/api/http-client";
import type { PaginatedList } from "@/lib/api/paginated-list";
import { unwrapPaginated } from "@/lib/api/unwrap-paginated";
import type { GetZonesParams, ZoneDto } from "@/modules/zones/api/types/dto";

export const getZones = async ({
  page,
  limit,
  search = "",
  sortBy = "sector",
  sortOrder = "asc",
  signal,
}: GetZonesParams): Promise<PaginatedList<ZoneDto>> => {
  const query = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    search,
    sortBy,
    sortOrder,
  });

  const response = await apiRequest<unknown>(`zones?${query.toString()}`, {
    signal,
    errorMessage: "Failed to fetch zones",
  });
  return unwrapPaginated<ZoneDto>(response);
};
