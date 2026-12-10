# API: Zones

Entity: [entities/layout.md](../entities/layout.md). Types: `modules/zones/api/types/dto.ts`.

---

### GET `zones`

|                  |                                                                                                                      |
| ---------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ ADMIN                                                                                                              |
| **Request**      | Query: `page`, `limit`, опц. `search`, `sortBy` (`title`\|`bar`\|`sector`\|`createdAt`), `sortOrder` (`asc`\|`desc`) |
| **Response 200** | `ZonesResponseDto`: `{ message, data: ZoneDto[], pagination: { page, limit, total, totalPages, hasNext, hasPrev } }` |
| **Errors**       | 401, 403, 500                                                                                                        |
| **Mobile**       | `getZones.ts` · `useZonesQuery` · Key: `["zones", { page, limit, search, sortBy, sortOrder }]`                       |

---

### GET `zones/:zoneId`

|                  |                                                                     |
| ---------------- | ------------------------------------------------------------------- |
| **Min role**     | ≥ ADMIN                                                             |
| **Request**      | Path: `zoneId`                                                      |
| **Response 200** | `ZoneResponse`: `{ data: ZoneDto }`                                 |
| **Errors**       | 400, 401, 403, 404, 500                                             |
| **Mobile**       | `getZoneById.ts` · `useZoneByIdQuery` · Key: `["zone", { zoneId }]` |

---

### POST `zones`

|                      |                                                              |
| -------------------- | ------------------------------------------------------------ |
| **Min role**         | ≥ ADMIN                                                      |
| **Request**          | Body: `CreateZoneDto` (`title`, `bar`, `sector?`)            |
| **Response 201/200** | `ZoneDto` (service может развернуть `.data`)                 |
| **Errors**           | 400, 401, 403, 500                                           |
| **Mobile**           | `createZone.ts` · `useCreateZoneMutation` · Inv: `["zones"]` |

---

### PUT `zones/:zoneId`

|                  |                                                              |
| ---------------- | ------------------------------------------------------------ |
| **Min role**     | ≥ ADMIN                                                      |
| **Request**      | Path: `zoneId` · Body: `UpdateZoneDto`                       |
| **Response 200** | `ZoneDto`                                                    |
| **Errors**       | 400, 401, 403, 404, 500                                      |
| **Mobile**       | `updateZone.ts` · `useUpdateZoneMutation` · Inv: `["zones"]` |

---

### DELETE `zones/:zoneId`

|                  |                                                              |
| ---------------- | ------------------------------------------------------------ |
| **Min role**     | ≥ PRIME                                                      |
| **Request**      | Path: `zoneId`                                               |
| **Response 200** | `DeleteZoneResponse`: `{ message, data: ZoneDto }`           |
| **Errors**       | 401, 403, 404, 500                                           |
| **Mobile**       | `deleteZone.ts` · `useDeleteZoneMutation` · Inv: `["zones"]` |
