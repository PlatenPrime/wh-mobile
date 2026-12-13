import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type { CreateZoneDto, ZoneDto } from "@/modules/zones/api/types/dto";

export const createZone = async (
  data: CreateZoneDto,
  signal?: AbortSignal,
): Promise<ZoneDto> => {
  const responseData = await apiRequest<unknown>("zones", {
    method: "POST",
    body: data,
    signal,
    errorMessage: "Failed to create zone",
  });
  return unwrapData<ZoneDto>(
    responseData,
    "Failed to create zone: missing data in response",
  );
};
