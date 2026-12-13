import { apiRequest } from "@/lib/api/http-client";
import type { CreateZoneDto, ZoneDto } from "@/modules/zones/api/types/dto";

export const createZone = async (
  data: CreateZoneDto,
  signal?: AbortSignal,
): Promise<ZoneDto> => {
  const responseData = await apiRequest<{ data: ZoneDto }>("zones", {
    method: "POST",
    body: data,
    signal,
    errorMessage: "Failed to create zone",
  });
  return responseData.data;
};
