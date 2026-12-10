# API: Segs

Entity: [entities/layout.md](../entities/layout.md).  
Клиентские сервисы лежат в `modules/blocks/api/services` (отдельного модуля `segs` нет).

---

### GET `segs/by-block/:blockId`

|                  |                                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ ADMIN                                                                                       |
| **Request**      | Path: `blockId`                                                                               |
| **Response 200** | `SegmentsResponseDto`: `{ exists, message, data: SegmentDto[] }`                              |
| **Errors**       | 400, 401, 403, 500                                                                            |
| **Mobile**       | `getSegmentsByBlock.ts` · `useSegmentsByBlockQuery` · Key: `["segs",{ by:"block", blockId }]` |

---

### GET `segs/:id`

|                  |                                                                    |
| ---------------- | ------------------------------------------------------------------ |
| **Min role**     | ≥ ADMIN                                                            |
| **Request**      | Path: `id`                                                         |
| **Response 200** | `SegmentResponse`: `{ exists, message, data: SegmentDto \| null }` |
| **Errors**       | 400, 401, 403, 500                                                 |
| **Mobile**       | `getSegment.ts` · `useSegmentQuery` · Key: `["segs", id]`          |

---

### GET `segs/:segId/zones`

|                  |                                                                                              |
| ---------------- | -------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ ADMIN                                                                                      |
| **Request**      | Path: `segId`                                                                                |
| **Response 200** | `ZonesBySegmentResponse`: `{ exists, message, data: ZoneWithSegmentDto[] }`                  |
| **Errors**       | 400, 401, 403, 500                                                                           |
| **Mobile**       | `getZonesBySegment.ts` · `useZonesBySegmentQuery` · Key: `["zones",{ by:"segment", segId }]` |
