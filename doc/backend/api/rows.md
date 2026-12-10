# API: Rows

Entity: [entities/stock.md](../entities/stock.md). Types: `modules/rows/api/types/dto.ts`.

---

### GET `rows`

|                  |                                                 |
| ---------------- | ----------------------------------------------- |
| **Min role**     | ≥ USER                                          |
| **Request**      | —                                               |
| **Response 200** | **Raw array** `RowDto[]`                        |
| **Errors**       | 401, 403, 500                                   |
| **Mobile**       | `getRows.ts` · `useRowsQuery` · Key: `["rows"]` |

---

### GET `rows/id/:rowId`

|                  |                                                                 |
| ---------------- | --------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                          |
| **Request**      | Path: `rowId`                                                   |
| **Response 200** | `RowResponse`: `{ data: RowDto }`                               |
| **Errors**       | 400, 401, 403, 404, 500                                         |
| **Mobile**       | `getRowById.ts` · `useRowByIdQuery` · Key: `["row", { rowId }]` |

---

### GET `rows/title/:title`

|                  |                                                                          |
| ---------------- | ------------------------------------------------------------------------ |
| **Min role**     | ≥ USER                                                                   |
| **Request**      | Path: `title` (URL-encoded)                                              |
| **Response 200** | `RowResponse`: `{ data: RowDto }`                                        |
| **Errors**       | 400, 401, 403, 404, 500                                                  |
| **Mobile**       | `getRowByTitle.ts` · `useRowByTitleQuery` · Key: `["row", { rowTitle }]` |

---

### POST `rows`

|                      |                                                           |
| -------------------- | --------------------------------------------------------- |
| **Min role**         | ≥ ADMIN                                                   |
| **Request**          | Body: `CreateRowDto` `{ title }`                          |
| **Response 201/200** | `RowDto`                                                  |
| **Errors**           | 400, 401, 403, 500                                        |
| **Mobile**           | `createRow.ts` · `useCreateRowMutation` · Inv: `["rows"]` |

---

### PUT `rows/:rowId`

|                  |                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------- |
| **Min role**     | ≥ ADMIN                                                                             |
| **Request**      | Path: `rowId` · Body: `UpdateRowDto` `{ title? }`                                   |
| **Response 200** | `RowDto`                                                                            |
| **Errors**       | 400, 401, 403, 404, 500                                                             |
| **Mobile**       | `updateRow.ts` · `useUpdateRowMutation` · Inv: `["rows"]`, `["row"]`, `["pallets"]` |

---

### DELETE `rows/:rowId`

|                  |                                                                          |
| ---------------- | ------------------------------------------------------------------------ |
| **Min role**     | ≥ PRIME                                                                  |
| **Request**      | Path: `rowId`                                                            |
| **Response 200** | `DeleteRowResponse`: `{ message }`                                       |
| **Errors**       | 401, 403, 404, 500                                                       |
| **Mobile**       | `deleteRow.ts` · `useDeleteRowMutation` · Inv: `["rows"]`, `["pallets"]` |
