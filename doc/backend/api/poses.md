# API: Poses

Entity: [entities/stock.md](../entities/stock.md). Types: `modules/poses/api/types/index.ts`.

---

### GET `poses/by-artikul/:artikul`

|                  |                                                                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                                                                                |
| **Request**      | Path: `artikul`                                                                                                                       |
| **Response 200** | `GetPosesByArtikulResponse`: `{ total, totalQuant, totalBoxes, pogrebi: WarehouseData, merezhi: WarehouseData }`                      |
| **Errors**       | 400, 401, 403, 500                                                                                                                    |
| **Mobile**       | `getPosesByArtikul.ts` (может развернуть `{ success, data }`) · `usePosesByArtikulQuery` · Key: `["poses",{ by:"artikul", artikul }]` |

---

### GET `poses/by-pallet/:palletId`

|                  |                                                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                                                  |
| **Request**      | Path: `palletId` · Query: `sortBy`, `sortOrder`                                                         |
| **Response 200** | **Raw array** `IPos[]`                                                                                  |
| **Errors**       | 400, 401, 403, 500                                                                                      |
| **Mobile**       | `getPosesByPalletId.ts` · `usePosesByPalletQuery` · Key: `["poses",{ by:"pallet", palletId, …params }]` |

---

### POST `poses`

|                      |                                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **Min role**         | ≥ EDITOR                                                                                                            |
| **Request**          | Body: `CreatePosDto` (`palletId`, `rowId`, `artikul`, `quant`, `boxes`, опц. `nameukr`, `date`, `sklad`, `comment`) |
| **Response 201/200** | `PosResponse`: `{ data: IPos }`                                                                                     |
| **Errors**           | 400, 401, 403, 500                                                                                                  |
| **Mobile**           | `createPos.ts` · `useCreatePosMutation` · Inv: poses, pallet, pallets, row                                          |

---

### PUT `poses/:id`

|                  |                                                                                                          |
| ---------------- | -------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ ADMIN                                                                                                  |
| **Request**      | Path: `id` · Body: `UpdatePosDto` (`Partial<CreatePosDto>`)                                              |
| **Response 200** | `PosResponse`: `{ data: IPos }`                                                                          |
| **Errors**       | 400, 401, 403, 404, 500                                                                                  |
| **Mobile**       | `updatePos.ts` · `useUpdatePosMutation` / `useUpdatePosByIdMutation` · Inv: poses (+ pallets/row в ById) |

---

### DELETE `poses/:id`

|                  |                                                                         |
| ---------------- | ----------------------------------------------------------------------- |
| **Min role**     | ≥ ADMIN                                                                 |
| **Request**      | Path: `id`                                                              |
| **Response 200** | `DeletePosResponse`: `{ message }`                                      |
| **Errors**       | 401, 403, 404, 500                                                      |
| **Mobile**       | `deletePos.ts` · `useDeletePosMutation` · Inv: `["poses"]`, pallet, row |
