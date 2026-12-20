import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type { BoxDto, CreateBoxDto } from "@/modules/boxes/api/types/dto";

export const createBox = async (
  data: CreateBoxDto,
  signal?: AbortSignal,
): Promise<BoxDto> => {
  const response = await apiRequest<unknown>("boxes", {
    method: "POST",
    body: data,
    signal,
    errorMessage: "Failed to create box",
  });
  return unwrapData<BoxDto>(response);
};
