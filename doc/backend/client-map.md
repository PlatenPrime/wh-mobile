# Client map: endpoint ↔ mobile

Пути файлов относительно `mobile/`. Query keys — как в hooks. Mutation keys отсутствуют.

## Auth (без React Query)

| Method | Path                 | Service                                   | Caller                          | DTO / shape                     |
| ------ | -------------------- | ----------------------------------------- | ------------------------------- | ------------------------------- |
| POST   | `auth/login`         | `modules/auth/api/services/login.ts`      | `AuthProvider.login`            | `{ user: User, token: string }` |
| POST   | `auth/register`      | `modules/auth/api/services/register.ts`   | `AuthProvider.register`         | object with `user` → auto-login |
| GET    | `auth/me/:id`        | `modules/auth/api/services/getMe.ts`      | `AuthProvider.fetchCurrentUser` | `{ user, token? }`              |
| PUT    | `auth/users/:userId` | `modules/auth/api/services/updateUser.ts` | `AuthProvider.updateUser`       | `{ user, token? }`              |

Контекст: `modules/auth/api/hooks/useAuth.ts` → только чтение `AuthContext`.

---

## Arts

Barcode / label lookup goes only through list `search` (`Art.bar`); there is no `arts/bar` client path. Camera scan inserts into the same `search` state as manual input.

| Method | Path                       | Service                                                | Hook                              | queryKey / invalidate                               | Types                             |
| ------ | -------------------------- | ------------------------------------------------------ | --------------------------------- | --------------------------------------------------- | --------------------------------- |
| GET    | `arts?page&limit&search&…` | `modules/arts/api/services/queries/getArtsByParams.ts` | `…/useArtsInfiniteQuery.tsx`      | `["arts", "infinite", { limit, search, …filters }]` | `ArtsDto`                         |
| GET    | `arts/zone/:zone`          | `…/getArtsByZone.ts`                                   | `…/useArtsByZoneQuery.tsx`        | `["arts", "by-zone", zone]`                         | `ArtsByZoneResponse` / `ArtDto[]` |
| GET    | `arts/artikul/:artikul`    | `…/getOneArtByArtikul.ts`                              | `…/useOneArtQuery.tsx`            | `["arts", "detail", { artikul }]`                   | `ArtResponse`                     |
| GET    | `arts/btrade/:artikul`     | `…/getBtradeArtDataByArtikul.ts`                       | `…/useBtradeArtDataQuery.tsx`     | `["arts", "btrade", { artikul }]`                   | `BtradeArtInfoResponse`           |
| PATCH  | `arts/:id/limit`           | `…/mutations/updateArtLimitById.ts`                    | `…/useUpdateArtLimitMutation.tsx` | inv: `["arts", "detail", { artikul }]`, `["arts"]`  | `ArtDto`                          |

Types: `modules/arts/api/types/dto.ts`. Keys: `modules/arts/api/hooks/queryKeys.ts` (`artsKeys`).

---

## Asks

| Method | Path                       | Service                     | Hook                                                              | queryKey / invalidate                | Types                                |
| ------ | -------------------------- | --------------------------- | ----------------------------------------------------------------- | ------------------------------------ | ------------------------------------ |
| POST   | `asks`                     | `…/mutations/createAsk.ts`  | `…/useCreateAskMutation.tsx`                                      | inv: `["asks"]`, `["defs","latest"]` | `CreateAskRequest` → `AskDto`        |
| GET    | `asks/by-date?date=`       | `…/getAsksByDate.ts`        | `…/useAsksByDateQuery.tsx`                                        | `["asks","by-date",{ date }]`        | `GetAsksByDateResponse`              |
| GET    | `asks/by-artikul?artikul=` | `…/getAsksByArtikul.ts`     | `…/useAsksByArtikulQuery.tsx`                                     | `["asks","by-artikul",{ artikul }]`  | `GetAsksByArtikulResponse`           |
| GET    | `asks/pulls`               | `…/getAsksPulls.ts`         | `…/useAsksPullsQuery.tsx`                                         | `["asks","pulls"]`                   | `GetAsksPullsResponse`               |
| GET    | `asks/:id/pull`            | `…/getAskPull.ts`           | `…/useAskPullQuery.tsx`                                           | `["asks", id, "pull"]`               | `GetAskPullByIdResponse`             |
| GET    | `asks/:id`                 | `…/getAskById.ts`           | `…/useAskQuery.tsx`                                               | `["asks", id]`                       | `GetAskByIdResponse`                 |
| PATCH  | `asks/:id/pull`            | `…/pullAskById.ts`          | `…/usePullAskMutation.tsx`                                        | inv: ask, ask/pull, asks, pulls      | `PullAskRequest` → `AskDto`          |
| PATCH  | `asks/:id/complete`        | `…/completeAskById.ts`      | `…/useCompleteAskMutation.tsx`                                    | inv: ask, asks, defs                 | `{ solverId }` → `AskDto`            |
| PATCH  | `asks/:id/reject`          | `…/rejectAskById.ts`        | `…/useRejectAskMutation.tsx`                                      | inv: ask, asks, defs                 | `{ solverId }` → `AskDto`            |
| PATCH  | `asks/:id/actions`         | `…/updateAskActionsById.ts` | `useUpdateAskActionsMutation` / `useUpdateAskActionsByIdMutation` | inv: ask, asks                       | `UpdateAskActionsRequest` → `AskDto` |
| DELETE | `asks/:id`                 | `…/deleteAskById.ts`        | `…/useDeleteAskMutation.tsx`                                      | inv: `["asks"]`, `["defs","latest"]` | `void`                               |

Types: `modules/asks/api/types/dto.ts`. Request interfaces — в файлах mutations.

---

## Defs

| Method | Path          | Service                                              | Hook                       | queryKey            | Types                   |
| ------ | ------------- | ---------------------------------------------------- | -------------------------- | ------------------- | ----------------------- |
| GET    | `defs/latest` | `modules/defs/api/services/queries/getLatestDefs.ts` | `…/useLatestDefsQuery.tsx` | `["defs","latest"]` | `GetLatestDefsResponse` |

Timeout клиента: 60s.

---

## Blocks / Segs

| Method | Path                     | Service                   | Hook                            | queryKey                            | Types                    |
| ------ | ------------------------ | ------------------------- | ------------------------------- | ----------------------------------- | ------------------------ |
| GET    | `blocks`                 | `…/getBlocks.ts`          | `…/useBlocksQuery.tsx`          | `["blocks"]`                        | `BlocksResponseDto`      |
| GET    | `blocks/:id`             | `…/getBlock.ts`           | `…/useBlockQuery.tsx`           | `["blocks", id]`                    | `BlockResponse`          |
| GET    | `segs/:id`               | `…/getSegment.ts`         | `…/useSegmentQuery.tsx`         | `["segs", id]`                      | `SegmentResponse`        |
| GET    | `segs/by-block/:blockId` | `…/getSegmentsByBlock.ts` | `…/useSegmentsByBlockQuery.tsx` | `["segs",{ by:"block", blockId }]`  | `SegmentsResponseDto`    |
| GET    | `segs/:segId/zones`      | `…/getZonesBySegment.ts`  | `…/useZonesBySegmentQuery.tsx`  | `["zones",{ by:"segment", segId }]` | `ZonesBySegmentResponse` |

Types: `modules/blocks/api/types/index.ts`. Mutations нет.

---

## Zones

| Method | Path                                       | Service            | Hook                          | queryKey / invalidate                                   | Types                       |
| ------ | ------------------------------------------ | ------------------ | ----------------------------- | ------------------------------------------------------- | --------------------------- |
| GET    | `zones?page&limit&search&sortBy&sortOrder` | `…/getZones.ts`    | `…/useZonesQuery.tsx`         | `["zones", { page, limit, search, sortBy, sortOrder }]` | `ZonesResponseDto`          |
| GET    | `zones/:zoneId`                            | `…/getZoneById.ts` | `…/useZoneByIdQuery.tsx`      | `["zone", { zoneId }]`                                  | `ZoneResponse`              |
| POST   | `zones`                                    | `…/createZone.ts`  | `…/useCreateZoneMutation.tsx` | inv: `["zones"]`                                        | `CreateZoneDto` → `ZoneDto` |
| PUT    | `zones/:zoneId`                            | `…/updateZone.ts`  | `…/useUpdateZoneMutation.tsx` | inv: `["zones"]`                                        | `UpdateZoneDto` → `ZoneDto` |
| DELETE | `zones/:zoneId`                            | `…/deleteZone.ts`  | `…/useDeleteZoneMutation.tsx` | inv: `["zones"]`                                        | `DeleteZoneResponse`        |

Types: `modules/zones/api/types/dto.ts`.

---

## Rows

| Method | Path                | Service              | Hook                         | queryKey / invalidate                     | Types                     |
| ------ | ------------------- | -------------------- | ---------------------------- | ----------------------------------------- | ------------------------- |
| GET    | `rows`              | `…/getRows.ts`       | `…/useRowsQuery.tsx`         | `["rows"]`                                | `RowDto[]`                |
| GET    | `rows/id/:rowId`    | `…/getRowById.ts`    | `…/useRowByIdQuery.tsx`      | `["row", { rowId }]`                      | `RowResponse`             |
| GET    | `rows/title/:title` | `…/getRowByTitle.ts` | `…/useRowByTitleQuery.tsx`   | `["row", { rowTitle }]`                   | `RowResponse`             |
| POST   | `rows`              | `…/createRow.ts`     | `…/useCreateRowMutation.tsx` | inv: `["rows"]`                           | `CreateRowDto` → `RowDto` |
| PUT    | `rows/:rowId`       | `…/updateRow.ts`     | `…/useUpdateRowMutation.tsx` | inv: `["rows"]`, `["row"]`, `["pallets"]` | `UpdateRowDto` → `RowDto` |
| DELETE | `rows/:rowId`       | `…/deleteRow.ts`     | `…/useDeleteRowMutation.tsx` | inv: `["rows"]`, `["pallets"]`            | `DeleteRowResponse`       |

Types: `modules/rows/api/types/dto.ts`.

---

## Pallets

| Method | Path                      | Service                       | Hook                                      | queryKey / invalidate                     | Types                                                            |
| ------ | ------------------------- | ----------------------------- | ----------------------------------------- | ----------------------------------------- | ---------------------------------------------------------------- |
| GET    | `pallets/empty`           | `…/getEmptyPallets.ts`        | `…/useEmptyPalletsQuery.tsx`              | `["pallets",{ option:"empty" }]`          | `PalletListResponse`                                             |
| GET    | `pallets/by-row/:rowId`   | `…/getPalletsByRowId.ts`      | `…/usePalletsByRowQuery.tsx`              | `["pallets",{ by:"row", rowId }]`         | `PalletShortListResponse`                                        |
| GET    | `pallets/by-title/:title` | `…/getPalletByTitle.ts`       | `…/usePalletByTitleQuery.tsx`             | `["pallet",{ palletTitle }]`              | `PalletResponse`                                                 |
| GET    | `pallets/:id`             | `…/getPalletById.ts`          | `…/usePalletByIdQuery.tsx`                | `["pallet",{ palletId }]`                 | `PalletResponse`                                                 |
| POST   | `pallets`                 | `…/createPallet.ts`           | `…/useCreatePalletMutation.tsx`           | inv: pallets + row keys                   | `CreatePalletDto` → `PalletResponse`                             |
| PUT    | `pallets/:id`             | `…/updatePallet.ts`           | `…/useUpdatePalletMutation.tsx`           | inv: pallets + row                        | `UpdatePalletDto` → `PalletResponse`                             |
| DELETE | `pallets/:id`             | `…/deletePallet.ts`           | `…/useDeletePalletMutation.tsx`           | inv: poses + pallet + row                 | `DeletePalletResponse`                                           |
| DELETE | `pallets/:id/poses`       | `…/clearPallet.ts`            | `…/useClearPalletMutation.tsx`            | inv: poses + pallet + pallets + rows      | `ClearPalletResponse`                                            |
| DELETE | `pallets/:id/empty-poses` | `…/deletePalletEmptyPoses.ts` | `…/useDeletePalletEmptyPosesMutation.tsx` | как clear                                 | `DeletePalletEmptyPosesResponse`                                 |
| POST   | `pallets/move-poses`      | `…/movePalletPoses.ts`        | `…/useMovePalletPosesMutation.tsx`        | inv: poses, pallets, rows (source+target) | `{ sourcePalletId, targetPalletId }` → `MovePalletPosesResponse` |

Types: `modules/pallets/api/types/index.ts` (+ response interfaces в mutation files).

> Note: read keys use `{ palletId }` / `{ palletTitle }`; часть invalidations использует `{ id }` — смотри конкретный hook.

---

## Poses

| Method | Path                                         | Service                   | Hook                                                | queryKey / invalidate                          | Types                       |
| ------ | -------------------------------------------- | ------------------------- | --------------------------------------------------- | ---------------------------------------------- | --------------------------- |
| GET    | `poses/by-artikul/:artikul`                  | `…/getPosesByArtikul.ts`  | `…/usePosesByArtikulQuery.tsx`                      | `["poses",{ by:"artikul", artikul }]`          | `GetPosesByArtikulResponse` |
| GET    | `poses/by-pallet/:palletId?sortBy&sortOrder` | `…/getPosesByPalletId.ts` | `…/usePosesByPalletQuery.tsx`                       | `["poses",{ by:"pallet", palletId, …params }]` | `IPos[]`                    |
| POST   | `poses`                                      | `…/createPos.ts`          | `…/useCreatePosMutation.tsx`                        | inv: poses, pallet, pallets, row               | `CreatePosDto` → `IPos`     |
| PUT    | `poses/:id`                                  | `…/updatePos.ts`          | `useUpdatePosMutation` / `useUpdatePosByIdMutation` | inv: poses (+ pallets/row в ById)              | `UpdatePosDto` → `IPos`     |
| DELETE | `poses/:id`                                  | `…/deletePos.ts`          | `…/useDeletePosMutation.tsx`                        | inv: `["poses"]`, pallet, row                  | `DeletePosResponse`         |

Types: `modules/poses/api/types/index.ts`.

---

## Boxes

Скан паллеты грузит полный список один раз и ищет штрихкод локально. `GET boxes/bar/:barcode` клиент не вызывает.

| Method | Path           | Service                                             | Hook                         | queryKey / invalidate | Types                     |
| ------ | -------------- | --------------------------------------------------- | ---------------------------- | --------------------- | ------------------------- |
| GET    | `boxes/all`    | `modules/boxes/api/services/queries/getAllBoxes.ts` | `…/useAllBoxesQuery.tsx`     | `["boxes","all"]`     | `BoxDto[]`                |
| POST   | `boxes`        | `…/mutations/createBox.ts`                          | `…/useCreateBoxMutation.tsx` | inv: `["boxes"]`      | `CreateBoxDto` → `BoxDto` |
| PATCH  | `boxes/id/:id` | `…/mutations/updateBox.ts`                          | `…/useUpdateBoxMutation.tsx` | inv: `["boxes"]`      | `UpdateBoxDto` → `BoxDto` |

Types: `modules/boxes/api/types/dto.ts`. Keys: `modules/boxes/api/hooks/queryKeys.ts` (`boxesKeys`).

---

## Media

| Method | Path                                   | Builder                                   | Auth |
| ------ | -------------------------------------- | ----------------------------------------- | ---- |
| GET    | `media/sharik/:artikul?size=prev\|big` | `modules/arts/constants/art-image-url.ts` | Нет  |

---

## Быстрый поиск по модулю

| Модуль             | API docs                                                                                         | Entity                                     |
| ------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| auth               | [api/auth.md](./api/auth.md)                                                                     | [entities/user.md](./entities/user.md)     |
| arts               | [api/arts.md](./api/arts.md)                                                                     | [entities/art.md](./entities/art.md)       |
| asks               | [api/asks.md](./api/asks.md)                                                                     | [entities/ask.md](./entities/ask.md)       |
| blocks/segs        | [api/blocks.md](./api/blocks.md), [api/segs.md](./api/segs.md)                                   | [entities/layout.md](./entities/layout.md) |
| zones              | [api/zones.md](./api/zones.md)                                                                   | [entities/layout.md](./entities/layout.md) |
| rows/pallets/poses | [api/rows.md](./api/rows.md), [api/pallets.md](./api/pallets.md), [api/poses.md](./api/poses.md) | [entities/stock.md](./entities/stock.md)   |
| boxes              | [api/boxes.md](./api/boxes.md)                                                                   | [entities/boxes.md](./entities/boxes.md)   |
| defs               | [api/defs.md](./api/defs.md)                                                                     | [entities/defs.md](./entities/defs.md)     |
| media              | [api/media.md](./api/media.md)                                                                   | [entities/media.md](./entities/media.md)   |
