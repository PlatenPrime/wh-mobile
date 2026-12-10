# API: Asks

Entity: [entities/ask.md](../entities/ask.md). Types: `modules/asks/api/types/dto.ts`.

---

### POST `asks`

|                      |                                                                                                |
| -------------------- | ---------------------------------------------------------------------------------------------- |
| **Min role**         | ≥ USER                                                                                         |
| **Request**          | Body `CreateAskRequest`: `artikul`, `askerId`; опц. `nameukr`, `quant`, `com`, `sklad`, `zone` |
| **Response 201/200** | `AskDto`                                                                                       |
| **Errors**           | 400, 401, 403, 500                                                                             |
| **Mobile**           | `createAsk.ts` · `useCreateAskMutation` · Inv: `["asks"]`, `["defs","latest"]`                 |

---

### GET `asks/by-date`

|                  |                                                                                                                               |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                                                                        |
| **Request**      | Query: `date` (YYYY-MM-DD)                                                                                                    |
| **Response 200** | `GetAsksByDateResponse`: `{ message, data: AskDto[], date, count, newCount, processingCount, completedCount, rejectedCount }` |
| **Errors**       | 400, 401, 403, 500                                                                                                            |
| **Mobile**       | `getAsksByDate.ts` · `useAsksByDateQuery` · Key: `["asks","by-date",{ date }]`                                                |

---

### GET `asks/by-artikul`

|                  |                                                                                            |
| ---------------- | ------------------------------------------------------------------------------------------ |
| **Min role**     | ≥ USER                                                                                     |
| **Request**      | Query: `artikul`                                                                           |
| **Response 200** | `GetAsksByArtikulResponse` (как by-date + `artikul`)                                       |
| **Errors**       | 400, 401, 403, 500                                                                         |
| **Mobile**       | `getAsksByArtikul.ts` · `useAsksByArtikulQuery` · Key: `["asks","by-artikul",{ artikul }]` |

---

### GET `asks/pulls`

|                  |                                                                                                                      |
| ---------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                                                               |
| **Request**      | —                                                                                                                    |
| **Response 200** | `GetAsksPullsResponse`: `{ message, data: { positionsBySector: { sector, positions: IPositionForPullsPage[] }[] } }` |
| **Errors**       | 401, 403, 500                                                                                                        |
| **Mobile**       | `getAsksPulls.ts` · `useAsksPullsQuery` · Key: `["asks","pulls"]`                                                    |

---

### GET `asks/:id/pull`

|                  |                                                                   |
| ---------------- | ----------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                            |
| **Request**      | Path: `id`                                                        |
| **Response 200** | `GetAskPullByIdResponse`: `{ data: GetAskPullResponse }`          |
| **Errors**       | 400, 401, 403, 404, 500                                           |
| **Mobile**       | `getAskPull.ts` · `useAskPullQuery` · Key: `["asks", id, "pull"]` |

---

### GET `asks/:id`

|                  |                                                       |
| ---------------- | ----------------------------------------------------- |
| **Min role**     | ≥ USER                                                |
| **Request**      | Path: `id`                                            |
| **Response 200** | `GetAskByIdResponse`: `{ exists?, data: AskDto }`     |
| **Errors**       | 400, 401, 403, 500                                    |
| **Mobile**       | `getAskById.ts` · `useAskQuery` · Key: `["asks", id]` |

---

### PATCH `asks/:id/pull`

|                  |                                                                                                                       |
| ---------------- | --------------------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ EDITOR                                                                                                              |
| **Request**      | Path: `id` · Body `PullAskRequest`: `solverId`, `action`, `pullAskData: { palletData: { _id, title }, quant, boxes }` |
| **Response 200** | `AskDto`                                                                                                              |
| **Errors**       | 400, 401, 403, 404, 500                                                                                               |
| **Mobile**       | `pullAskById.ts` · `usePullAskMutation` · Inv: ask, ask/pull, asks, pulls                                             |

---

### PATCH `asks/:id/complete`

|                  |                                                                        |
| ---------------- | ---------------------------------------------------------------------- |
| **Min role**     | ≥ EDITOR                                                               |
| **Request**      | Path: `id` · Body: `{ solverId: string }`                              |
| **Response 200** | `AskDto`                                                               |
| **Errors**       | 400, 401, 403, 404, 500                                                |
| **Mobile**       | `completeAskById.ts` · `useCompleteAskMutation` · Inv: ask, asks, defs |

---

### PATCH `asks/:id/reject`

|                  |                                                                    |
| ---------------- | ------------------------------------------------------------------ |
| **Min role**     | ≥ EDITOR                                                           |
| **Request**      | Path: `id` · Body: `{ solverId: string }`                          |
| **Response 200** | `AskDto`                                                           |
| **Errors**       | 400, 401, 403, 404, 500                                            |
| **Mobile**       | `rejectAskById.ts` · `useRejectAskMutation` · Inv: ask, asks, defs |

---

### PATCH `asks/:id/actions`

|                  |                                                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ EDITOR                                                                                                       |
| **Request**      | Path: `id` · Body: `UpdateAskActionsRequest` `{ action: string, userId: string }`                              |
| **Response 200** | `AskDto`                                                                                                       |
| **Errors**       | 400, 401, 403, 404, 500                                                                                        |
| **Mobile**       | `updateAskActionsById.ts` · `useUpdateAskActionsMutation` / `useUpdateAskActionsByIdMutation` · Inv: ask, asks |

---

### DELETE `asks/:id`

|                  |                                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------------------- |
| **Min role**     | PRIME/ADMIN — любая; иначе только владелец (`asker` == JWT user). USER/EDITOR без ownership → 403 |
| **Request**      | Path: `id`                                                                                        |
| **Response 200** | пусто / success (service → `void`)                                                                |
| **Errors**       | 401, 403, 404, 500                                                                                |
| **Mobile**       | `deleteAskById.ts` · `useDeleteAskMutation` · Inv: `["asks"]`, `["defs","latest"]`                |
