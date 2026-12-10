# API: Blocks

Entity: [entities/layout.md](../entities/layout.md). Types: `modules/blocks/api/types/index.ts`.  
Mobile: только чтение. Mutations layout на бэке есть — **вне surface**.

---

### GET `blocks`

|                  |                                                              |
| ---------------- | ------------------------------------------------------------ |
| **Min role**     | ≥ ADMIN                                                      |
| **Request**      | —                                                            |
| **Response 200** | `BlocksResponseDto`: `{ exists, message, data: BlockDto[] }` |
| **Errors**       | 401, 403, 500                                                |
| **Mobile**       | `getBlocks.ts` · `useBlocksQuery` · Key: `["blocks"]`        |

---

### GET `blocks/:id`

|                  |                                                                |
| ---------------- | -------------------------------------------------------------- |
| **Min role**     | ≥ ADMIN                                                        |
| **Request**      | Path: `id`                                                     |
| **Response 200** | `BlockResponse`: `{ exists, message, data: BlockDto \| null }` |
| **Errors**       | 400, 401, 403, 500                                             |
| **Mobile**       | `getBlock.ts` · `useBlockQuery` · Key: `["blocks", id]`        |
