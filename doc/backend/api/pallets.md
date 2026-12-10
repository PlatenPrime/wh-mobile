# API: Pallets

Entity: [entities/stock.md](../entities/stock.md). Types: `modules/pallets/api/types/index.ts`.

---

### GET `pallets/empty`

|                  |                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                                |
| **Request**      | —                                                                                     |
| **Response 200** | `IPallet[]` (`PalletListResponse`)                                                    |
| **Errors**       | 401, 403, 500                                                                         |
| **Mobile**       | `getEmptyPallets.ts` · `useEmptyPalletsQuery` · Key: `["pallets",{ option:"empty" }]` |

---

### GET `pallets/by-row/:rowId`

|                  |                                                                                          |
| ---------------- | ---------------------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                                   |
| **Request**      | Path: `rowId`                                                                            |
| **Response 200** | `PalletShortDto[]`                                                                       |
| **Errors**       | 400, 401, 403, 500                                                                       |
| **Mobile**       | `getPalletsByRowId.ts` · `usePalletsByRowQuery` · Key: `["pallets",{ by:"row", rowId }]` |

---

### GET `pallets/by-title/:title`

|                  |                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                              |
| **Request**      | Path: `title` (encoded)                                                             |
| **Response 200** | `PalletResponse`: `{ data: IPallet }`                                               |
| **Errors**       | 400, 401, 403, 404, 500                                                             |
| **Mobile**       | `getPalletByTitle.ts` · `usePalletByTitleQuery` · Key: `["pallet",{ palletTitle }]` |

---

### GET `pallets/:id`

|                  |                                                                            |
| ---------------- | -------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                     |
| **Request**      | Path: `id`                                                                 |
| **Response 200** | `PalletResponse`: `{ data: IPallet }` (с `poses: IPos[]`)                  |
| **Errors**       | 400, 401, 403, 404, 500                                                    |
| **Mobile**       | `getPalletById.ts` · `usePalletByIdQuery` · Key: `["pallet",{ palletId }]` |

---

### POST `pallets`

|                      |                                                                         |
| -------------------- | ----------------------------------------------------------------------- |
| **Min role**         | ≥ EDITOR                                                                |
| **Request**          | Body: `CreatePalletDto` (`title`, `rowData`, `isDef`, `sector?`)        |
| **Response 201/200** | `PalletResponse`                                                        |
| **Errors**           | 400, 401, 403, 500                                                      |
| **Mobile**           | `createPallet.ts` · `useCreatePalletMutation` · Inv: pallets + row keys |

---

### PUT `pallets/:id`

|                  |                                                                    |
| ---------------- | ------------------------------------------------------------------ |
| **Min role**     | ≥ EDITOR                                                           |
| **Request**      | Path: `id` · Body: `UpdatePalletDto`                               |
| **Response 200** | `PalletResponse`                                                   |
| **Errors**       | 400, 401, 403, 404, 500                                            |
| **Mobile**       | `updatePallet.ts` · `useUpdatePalletMutation` · Inv: pallets + row |

---

### DELETE `pallets/:id`

|                  |                                                                           |
| ---------------- | ------------------------------------------------------------------------- |
| **Min role**     | ≥ PRIME                                                                   |
| **Request**      | Path: `id`                                                                |
| **Response 200** | `DeletePalletResponse`: `{ message }`                                     |
| **Errors**       | 401, 403, 404, 500                                                        |
| **Mobile**       | `deletePallet.ts` · `useDeletePalletMutation` · Inv: poses + pallet + row |

---

### DELETE `pallets/:id/poses`

|                  |                                                                                    |
| ---------------- | ---------------------------------------------------------------------------------- |
| **Min role**     | ≥ EDITOR                                                                           |
| **Request**      | Path: `id`                                                                         |
| **Response 200** | `ClearPalletResponse`: `{ message }` — очистить все позиции паллеты                |
| **Errors**       | 401, 403, 404, 500                                                                 |
| **Mobile**       | `clearPallet.ts` · `useClearPalletMutation` · Inv: poses + pallet + pallets + rows |

---

### DELETE `pallets/:id/empty-poses`

|                  |                                                                                 |
| ---------------- | ------------------------------------------------------------------------------- |
| **Min role**     | ≥ EDITOR                                                                        |
| **Request**      | Path: `id`                                                                      |
| **Response 200** | `DeletePalletEmptyPosesResponse`: `{ message }` — удалить только пустые позиции |
| **Errors**       | 401, 403, 404, 500                                                              |
| **Mobile**       | `deletePalletEmptyPoses.ts` · `useDeletePalletEmptyPosesMutation`               |

---

### POST `pallets/move-poses`

|                  |                                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ EDITOR                                                                                        |
| **Request**      | Body: `{ sourcePalletId: string, targetPalletId: string }`                                      |
| **Response 200** | `MovePalletPosesResponse`: `{ message, targetPallet?: IPallet }`                                |
| **Errors**       | 400, 401, 403, 404, 500                                                                         |
| **Mobile**       | `movePalletPoses.ts` · `useMovePalletPosesMutation` · Inv: poses, pallets, rows (source+target) |
