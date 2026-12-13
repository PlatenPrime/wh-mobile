import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type { IPos, UpdatePosDto } from "@/modules/poses/api/types";

export const updatePos = async (
  id: string,
  data: UpdatePosDto,
  signal?: AbortSignal,
): Promise<IPos> => {
  const response = await apiRequest<unknown>(`poses/${id}`, {
    method: "PUT",
    body: data,
    signal,
    errorMessage: "Failed to update pos",
  });
  return unwrapData<IPos>(response);
};
