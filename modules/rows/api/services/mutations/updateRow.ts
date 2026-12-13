import { apiRequest } from "@/lib/api/http-client";
import type { RowDto, UpdateRowDto } from "@/modules/rows/api/types/dto";

export const updateRow = async (
  rowId: string,
  data: UpdateRowDto,
  signal?: AbortSignal,
): Promise<RowDto> => {
  return apiRequest<RowDto>(`rows/${rowId}`, {
    method: "PUT",
    body: data,
    signal,
    errorMessage: "Failed to update row",
  });
};
