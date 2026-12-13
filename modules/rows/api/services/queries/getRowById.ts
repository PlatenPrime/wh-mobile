import { apiRequest } from "@/lib/api/http-client";
import type { RowResponse } from "@/modules/rows/api/types/dto";

export const getRowById = async (
  rowId: string,
  signal?: AbortSignal,
): Promise<RowResponse> => {
  return apiRequest<RowResponse>(`rows/id/${rowId}`, {
    signal,
    errorMessage: "Failed to fetch row",
  });
};
