import { apiRequest } from "@/lib/api/http-client";
import type { CreateRowDto, RowDto } from "@/modules/rows/api/types/dto";

export const createRow = async (
  data: CreateRowDto,
  signal?: AbortSignal,
): Promise<RowDto> => {
  return apiRequest<RowDto>("rows", {
    method: "POST",
    body: data,
    signal,
    errorMessage: "Failed to create row",
  });
};
