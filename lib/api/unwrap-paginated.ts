import { ApiError } from "./api-error";
import type { PaginatedList } from "./paginated-list";

type NestedPagination = {
  page?: unknown;
  limit?: unknown;
  total?: unknown;
  totalPages?: unknown;
  hasNext?: unknown;
  hasPrev?: unknown;
};

function asNumber(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function asBoolean(value: unknown): boolean | undefined {
  return typeof value === "boolean" ? value : undefined;
}

/**
 * Normalizes arts flat pagination and zones nested `pagination` into `PaginatedList<T>`.
 */
export function unwrapPaginated<T>(
  response: unknown,
  errorMessage = "Некоректна відповідь сервера: очікувався список з пагінацією",
): PaginatedList<T> {
  if (typeof response !== "object" || response === null) {
    throw new ApiError(502, errorMessage, response);
  }

  const body = response as {
    data?: unknown;
    total?: unknown;
    page?: unknown;
    totalPages?: unknown;
    limit?: unknown;
    hasNext?: unknown;
    hasPrev?: unknown;
    pagination?: NestedPagination;
  };

  if (!Array.isArray(body.data)) {
    throw new ApiError(502, errorMessage, response);
  }

  const nested = body.pagination;

  const page = asNumber(nested?.page ?? body.page, 1);
  const total = asNumber(nested?.total ?? body.total, body.data.length);
  const totalPages = asNumber(nested?.totalPages ?? body.totalPages, 1);
  const limit = asNumber(nested?.limit ?? body.limit, NaN);
  const hasNext = asBoolean(nested?.hasNext ?? body.hasNext);
  const hasPrev = asBoolean(nested?.hasPrev ?? body.hasPrev);

  const result: PaginatedList<T> = {
    data: body.data as T[],
    total,
    page,
    totalPages,
  };

  if (Number.isFinite(limit)) {
    result.limit = limit;
  }
  if (hasNext !== undefined) {
    result.hasNext = hasNext;
  }
  if (hasPrev !== undefined) {
    result.hasPrev = hasPrev;
  }

  return result;
}
