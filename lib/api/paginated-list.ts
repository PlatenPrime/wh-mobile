/**
 * Client-normalized paginated list.
 * Flattens both arts-style `{ data, total, page, totalPages }`
 * and zones-style `{ data, pagination: { … } }` envelopes.
 */
export interface PaginatedList<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
  limit?: number;
  hasNext?: boolean;
  hasPrev?: boolean;
}
