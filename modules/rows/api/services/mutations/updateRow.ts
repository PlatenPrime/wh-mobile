import { apiRequest } from "@/lib/api/http-client";
import { unwrapSuccessData } from "@/lib/api/unwrap-success-data";
import type { RowDto, UpdateRowDto } from "@/modules/rows/api/types/dto";

export const updateRow = async (
  rowId: string,
  data: UpdateRowDto,
  signal?: AbortSignal,
): Promise<RowDto> => {
  const response = await apiRequest<unknown>(`rows/${rowId}`, {
    method: "PUT",
    body: data,
    signal,
    errorMessage: "Failed to update row",
  });
  return unwrapSuccessData<RowDto>(response);
};
