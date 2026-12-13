import { apiRequest } from "@/lib/api/http-client";
import type { RowResponse } from "@/modules/rows/api/types/dto";

export const getRowByTitle = async (
  rowTitle: string,
  signal?: AbortSignal,
): Promise<RowResponse> => {
  return apiRequest<RowResponse>(`rows/title/${encodeURIComponent(rowTitle)}`, {
    signal,
    errorMessage: "Failed to fetch row",
  });
};
