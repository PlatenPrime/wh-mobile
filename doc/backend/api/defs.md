# API: Defs

Entity: [entities/defs.md](../entities/defs.md). Types: `modules/defs/api/types/dto.ts`.

---

### GET `defs/latest`

|                  |                                                                                                                                             |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                                                                                      |
| **Request**      | —                                                                                                                                           |
| **Response 200** | `GetLatestDefsResponse`: `{ exists, data: Def, message? }` где `Def` = `{ result, total, totalCriticalDefs, totalLimitDefs, calculatedAt }` |
| **Errors**       | 401, 403, 500; клиент: timeout 60s → abort error                                                                                            |
| **Mobile**       | Service: `getLatestDefs.ts` (AbortSignal + 60s timeout) · Hook: `useLatestDefsQuery` · Key: `["defs","latest"]`                             |

Живой расчёт, без персистенции. После create/complete/reject/delete ask — инвалидация этого ключа.
