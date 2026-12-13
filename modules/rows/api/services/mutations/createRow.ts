import { apiRequest } from "@/lib/api/http-client";
import { unwrapSuccessData } from "@/lib/api/unwrap-success-data";
import type { CreateRowDto, RowDto } from "@/modules/rows/api/types/dto";

export const createRow = async (
  data: CreateRowDto,
  signal?: AbortSignal,
): Promise<RowDto> => {
  const response = await apiRequest<unknown>("rows", {
    method: "POST",
    body: data,
    signal,
    errorMessage: "Failed to create row",
  });
  return unwrapSuccessData<RowDto>(response);
};
