import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type { RowDto } from "@/modules/rows/api/types/dto";

export const getRowById = async (
  rowId: string,
  signal?: AbortSignal,
): Promise<RowDto> => {
  const response = await apiRequest<unknown>(`rows/id/${rowId}`, {
    signal,
    errorMessage: "Failed to fetch row",
  });
  return unwrapData<RowDto>(response);
};
