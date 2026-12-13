import { apiRequest } from "@/lib/api/http-client";
import type { ArtsDto } from "@/modules/arts/api/types/dto";

export interface GetArtsParams {
  page: number;
  limit: number;
  search?: string;
  filters?: Record<string, string | number | boolean>;
  signal?: AbortSignal;
}

export const getArtsByParams = async ({
  page,
  limit,
  search = "",
  filters = {},
  signal,
}: GetArtsParams): Promise<ArtsDto> => {
  const query = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    search,
    ...Object.fromEntries(
      Object.entries(filters).map(([k, v]) => [k, String(v)]),
    ),
  });

  return apiRequest<ArtsDto>(`arts?${query.toString()}`, {
    signal,
    errorMessage: "Failed to fetch arts",
  });
};
