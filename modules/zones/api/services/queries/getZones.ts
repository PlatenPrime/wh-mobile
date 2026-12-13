import { apiRequest } from "@/lib/api/http-client";
import type {
  GetZonesParams,
  ZonesResponseDto,
} from "@/modules/zones/api/types/dto";

export const getZones = async ({
  page,
  limit,
  search = "",
  sortBy = "sector",
  sortOrder = "asc",
  signal,
}: GetZonesParams): Promise<ZonesResponseDto> => {
  const query = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    search,
    sortBy,
    sortOrder,
  });

  return apiRequest<ZonesResponseDto>(`zones?${query.toString()}`, {
    signal,
    errorMessage: "Failed to fetch zones",
  });
};
