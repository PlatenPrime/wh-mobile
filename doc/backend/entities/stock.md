# Entities: Stock (Row → Pallet → Pos)

Канон: `modules/rows/api/types/dto.ts`, `modules/pallets/api/types/index.ts`, `modules/poses/api/types/index.ts`.

## RowDto

| Поле                      | Тип                | Смысл           |
| ------------------------- | ------------------ | --------------- |
| `_id`                     | string             | ObjectId        |
| `title`                   | string             | название ряда   |
| `pallets`                 | `PalletShortDto[]` | краткие паллеты |
| `createdAt` / `updatedAt` | string             | ISO             |

### PalletShortDto (в rows)

`_id`, `title`, `sector?`, `isEmpty`, `isDef`.

### Envelopes

- `GET rows` → **raw** `RowDto[]`
- one: `RowResponse` = `{ data: RowDto }`
- `CreateRowDto` / `UpdateRowDto`: `{ title }` / `{ title? }`
- `DeleteRowResponse`: `{ message }` — delete ≥ PRIME

## IPallet

| Поле                        | Тип              | Смысл                       |
| --------------------------- | ---------------- | --------------------------- |
| `_id`                       | string           | ObjectId                    |
| `title`                     | string           | уникальное имя паллеты      |
| `row`                       | string           | Row ObjectId                |
| `rowData`                   | `{ _id, title }` | кэш                         |
| `poses`                     | `IPos[]`         | позиции (полный get by id)  |
| `sector?`                   | string           | сектор для сортировки pulls |
| `isDef`                     | boolean          | дефицитная паллета (defs)   |
| `createdAt?` / `updatedAt?` | string           | ISO                         |

### PalletShortDto (pallets module)

Как short, но `isEmpty?` опционален; `poses?` может быть массивом id.

### Envelopes / mutations

| Shape                                          | Использование                          |
| ---------------------------------------------- | -------------------------------------- |
| `PalletResponse` `{ data: IPallet }`           | get by id/title, create/update         |
| `PalletListResponse` = `IPallet[]`             | empty                                  |
| `PalletShortListResponse`                      | by-row                                 |
| `CreatePalletDto`                              | `title`, `rowData`, `isDef`, `sector?` |
| `UpdatePalletDto`                              | `title?`, `row?`, `sector?`, `isDef?`  |
| `ClearPalletResponse` / `DeletePalletResponse` | `{ message }`                          |
| `MovePalletPosesResponse`                      | `{ message, targetPallet? }`           |
| `DeletePalletEmptyPosesResponse`               | `{ message }`                          |

## IPos

| Поле                        | Тип                       | Смысл                                     |
| --------------------------- | ------------------------- | ----------------------------------------- |
| `_id`                       | string                    | ObjectId                                  |
| `pallet` / `row`            | string                    | ObjectIds                                 |
| `palletData`                | `{ _id, title, sector? }` | кэш                                       |
| `rowData`                   | `{ _id, title }`          | кэш                                       |
| `palletTitle` / `rowTitle`  | string                    | дубли кэша                                |
| `artikul`                   | string                    | → Art                                     |
| `nameukr?`                  | string                    | название                                  |
| `quant`                     | number                    | количество                                |
| `boxes`                     | number                    | число коробок на позиции; не документ Box |
| `date?`                     | string                    | дата партии/учёта                         |
| `sklad`                     | string                    | склад                                     |
| `comment`                   | string                    | комментарий                               |
| `limit?`                    | number                    | иногда прокидывается                      |
| `createdAt?` / `updatedAt?` | string                    | ISO                                       |

### CreatePosDto / UpdatePosDto

Create: `palletId`, `rowId`, `artikul`, `quant`, `boxes`, опц. `nameukr`, `date`, `sklad`, `comment`.  
Update: `Partial<CreatePosDto>`.

### GetPosesByArtikulResponse

```
{
  total, totalQuant, totalBoxes,
  pogrebi: { poses, quant, boxes },
  merezhi: { poses, quant, boxes }
}
```

`GET poses/by-pallet/:id` → **raw** `IPos[]` (query `sortBy`, `sortOrder`).

## Связи

Row 1—* Pallet 1—* Pos; Pos.artikul → Art; Pallet.isDef → вход defs.

`Pos.boxes` — счётчик упаковок на позиции. Справочник штрихкодов и допустимых количеств — сущность [Box](./boxes.md). На скане чип `quant` — штук в одной коробке; `Pos.boxes` задаёт пользователь (по умолчанию 1); в `Pos.quant` пишется произведение `quant × boxes`. В ручной форме создания позиции количество вводится как итог; выражение `20*4` записывает `quant=80` и `boxes=4`.
