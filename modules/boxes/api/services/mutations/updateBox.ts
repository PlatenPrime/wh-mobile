import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type { BoxDto, UpdateBoxDto } from "@/modules/boxes/api/types/dto";

export const updateBox = async (
  id: string,
  data: UpdateBoxDto,
  signal?: AbortSignal,
): Promise<BoxDto> => {
  const response = await apiRequest<unknown>(`boxes/id/${id}`, {
    method: "PATCH",
    body: data,
    signal,
    errorMessage: "Failed to update box",
  });
  return unwrapData<BoxDto>(response);
};
