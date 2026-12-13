# API: Arts

Entity: [entities/art.md](../entities/art.md). Types: `modules/arts/api/types/dto.ts`.

---

### GET `arts`

|                  |                                                                                                                                                                            |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                                                                                                                     |
| **Request**      | Query: `page`, `limit`, `search`, плюс строковые `filters` из hook. `search` матчит артикул, название и `Art.bar` (не `Zone.bar`); отдельного `arts/bar` / query `bar` нет |
| **Response 200** | `ArtsDto`: `{ data: ArtDto[], total, page, totalPages }`                                                                                                                   |
| **Errors**       | 401, 403, 500                                                                                                                                                              |
| **Mobile**       | Service: `…/queries/getArtsByParams.ts` · Hook: `useArtsInfiniteQuery` · Key: `["arts", "infinite", { limit, search, …filters }]`                                          |

---

### GET `arts/zone/:zone`

|                  |                                                                                             |
| ---------------- | ------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                                      |
| **Request**      | Path: `zone` (строка зоны)                                                                  |
| **Response 200** | `{ data: ArtDto[], total }` (см. service/types)                                             |
| **Errors**       | 401, 403, 500                                                                               |
| **Mobile**       | Service: `getArtsByZone.ts` · Hook: `useArtsByZoneQuery` · Key: `["arts", "by-zone", zone]` |

---

### GET `arts/artikul/:artikul`

|                  |                                                                                                    |
| ---------------- | -------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                                             |
| **Request**      | Path: `artikul`                                                                                    |
| **Response 200** | `ArtResponse`: `{ exists, message, data: ArtDto \| null }`                                         |
| **Errors**       | 401, 403, 500 (отсутствие часто через `exists: false`)                                             |
| **Mobile**       | Service: `getOneArtByArtikul.ts` · Hook: `useOneArtQuery` · Key: `["arts", "detail", { artikul }]` |

---

### GET `arts/btrade/:artikul`

|                  |                                                                                                                  |
| ---------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                                                           |
| **Request**      | Path: `artikul`                                                                                                  |
| **Response 200** | `BtradeArtInfoResponse`: `{ exists, message, data: { nameukr, price, quantity } \| null }`                       |
| **Errors**       | 401, 403, 500                                                                                                    |
| **Mobile**       | Service: `getBtradeArtDataByArtikul.ts` · Hook: `useBtradeArtDataQuery` · Key: `["arts", "btrade", { artikul }]` |

---

### PATCH `arts/:id/limit`

|                  |                                                                                                                                  |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ ADMIN                                                                                                                          |
| **Request**      | Path: `id` (Art ObjectId) · Body: `{ limit: number }`                                                                            |
| **Response 200** | `ArtDto`                                                                                                                         |
| **Errors**       | 400, 401, 403, 404, 500                                                                                                          |
| **Mobile**       | Service: `updateArtLimitById.ts` · Hook: `useUpdateArtLimitMutation` · Invalidate: `["arts", "detail", { artikul }]`, `["arts"]` |
