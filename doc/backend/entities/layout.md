# Entities: Layout (Block → Seg → Zone)

Канон: `modules/blocks/api/types/index.ts`, `modules/zones/api/types/dto.ts`.

## BlockDto

| Поле                      | Тип      | Смысл             |
| ------------------------- | -------- | ----------------- |
| `_id`                     | string   | ObjectId          |
| `title`                   | string   | название блока    |
| `order`                   | number   | порядок           |
| `segs`                    | string[] | Segment ObjectIds |
| `createdAt` / `updatedAt` | string   | ISO               |

Envelope: `BlocksResponseDto` / `BlockResponse` = `{ exists, message, data }`.

Mobile: только GET (`blocks`, `blocks/:id`). Min role **≥ ADMIN**.

## SegmentDto

| Поле                      | Тип                | Смысл           |
| ------------------------- | ------------------ | --------------- |
| `_id`                     | string             | ObjectId        |
| `block`                   | string             | Block ObjectId  |
| `blockData`               | `{ _id, title }`   | кэш             |
| `sector`                  | number             | сектор сегмента |
| `order`                   | number             | порядок в блоке |
| `zones`                   | `{ _id, title }[]` | кэш зон         |
| `createdAt` / `updatedAt` | string             | ISO             |

Envelope: `SegmentsResponseDto` / `SegmentResponse`.

Mobile GETs: `segs/:id`, `segs/by-block/:blockId`, `segs/:segId/zones`. Отдельного модуля `segs` в mobile нет — всё в `modules/blocks`.

## ZoneDto

| Поле                      | Тип    | Смысл                                              |
| ------------------------- | ------ | -------------------------------------------------- |
| `_id`                     | string | ObjectId                                           |
| `title`                   | string | название (часто совпадает с Art.zone по смыслу UI) |
| `bar`                     | number | штрих/бар-код зоны                                 |
| `sector`                  | number | сектор                                             |
| `createdAt` / `updatedAt` | string | ISO                                                |

### ZoneWithSegmentDto

Zone + опционально `seg?: { id }` — ответ `segs/:segId/zones`.

### Zones list envelope

`ZonesResponseDto`: `{ message, data: ZoneDto[], pagination: { page, limit, total, totalPages, hasNext, hasPrev } }`.

### Mutations

- `CreateZoneDto`: `title`, `bar`, опц. `sector`
- `UpdateZoneDto`: частичные те же поля
- `DeleteZoneResponse`: `{ message, data: ZoneDto }` — **≥ PRIME**

## Не путать

`Art.zone` — **string** на артикуле. `Zone` — документ layout. Связь логическая, не typed FK в mobile.
