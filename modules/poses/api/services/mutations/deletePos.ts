import { apiRequest } from "@/lib/api/http-client";
import type { DeletePosResponse } from "@/modules/poses/api/types";

export const deletePos = async (
  id: string,
  signal?: AbortSignal,
): Promise<DeletePosResponse> => {
  return apiRequest<DeletePosResponse>(`poses/${id}`, {
    method: "DELETE",
    signal,
    errorMessage: "Failed to delete pos",
  });
};
