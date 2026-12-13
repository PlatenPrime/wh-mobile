import { apiRequest } from "@/lib/api/http-client";
import type { DeleteRowResponse } from "@/modules/rows/api/types/dto";

export const deleteRow = async (
  rowId: string,
  signal?: AbortSignal,
): Promise<DeleteRowResponse> => {
  return apiRequest<DeleteRowResponse>(`rows/${rowId}`, {
    method: "DELETE",
    signal,
    errorMessage: "Failed to delete row",
  });
};
