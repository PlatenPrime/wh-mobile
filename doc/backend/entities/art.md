# Entity: Art

Канон: `modules/arts/api/types/dto.ts`.

## ArtDto

| Поле          | Тип              | Смысл                                                                |
| ------------- | ---------------- | -------------------------------------------------------------------- |
| `_id`         | string           | ObjectId                                                             |
| `artikul`     | string           | код Btrade (бизнес-ключ)                                             |
| `nameukr`     | string           | название UA                                                          |
| `namerus`     | string           | название RU                                                          |
| `zone`        | string           | **строка** зоны хранения (не ObjectId Zone)                          |
| `bar?`        | string           | штрихкод этикетки артикула (ключ может отсутствовать; не `Zone.bar`) |
| `limit?`      | number           | порог для статуса `limited` в defs                                   |
| `marker?`     | string           | служебная метка                                                      |
| `btradeStock` | `BtradeStockDto` | последний снимок остатка Btrade                                      |
| `__v`         | number           | mongoose version                                                     |

### BtradeStockDto

`value: number`, `date: string`, `_id: string`.

## Связанные response envelopes

- `ArtResponse` = `{ exists, message, data: ArtDto | null }`
- `ArtsDto` = `{ data: ArtDto[], total, page, totalPages }`
- `BtradeArtInfoDto` = `{ nameukr, price, quantity }` (live btrade, не полный Art)
- `BtradeArtInfoResponse` = `EntityResponse<BtradeArtInfoDto>`

## Связи

- **Pos / Ask** ссылаются по `artikul` (строка).
- **Defs** берёт `limit` как `defLimit` базу.
- **Media** — JPEG по `artikul`.
- **zone string** ↔ layout Zone по смыслу UI, не FK в mobile типах.
