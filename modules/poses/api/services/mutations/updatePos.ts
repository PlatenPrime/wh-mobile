import { apiRequest } from "@/lib/api/http-client";
import type { PosResponse, UpdatePosDto } from "@/modules/poses/api/types";

export const updatePos = async (
  id: string,
  data: UpdatePosDto,
  signal?: AbortSignal,
): Promise<PosResponse> => {
  return apiRequest<PosResponse>(`poses/${id}`, {
    method: "PUT",
    body: data,
    signal,
    errorMessage: "Failed to update pos",
  });
};
