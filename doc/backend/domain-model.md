# Domain model (складской домен mobile)

Две независимые иерархии + каталог артикулов + заявки + живые дефициты.

```mermaid
flowchart TB
  subgraph layout [Layout_ADMIN]
    Block --> Seg
    Seg --> Zone
  end
  subgraph stock [Stock_field]
    Row --> Pallet
    Pallet --> Pos
  end
  Art -.zone_string.-> Zone
  Pos -.artikul.-> Art
  Box -.artikul.-> Art
  Box -.scan_template.-> Pos
  User --> Ask
  Ask -.pull.-> Pallet
  Defs -.limits_and_def_poses.-> Art
  Defs -.open_asks.-> Ask
  Media["media_sharik"] -.artikul.-> Art
```

## Две иерархии

### Layout: Block → Seg → Zone

Логическая карта склада (зоны хранения артикулов). В mobile — в основном **чтение** blocks/segs; зоны ещё и CRUD.

- **Block** — блок склада (`order`, список seg ids).
- **Seg** — сегмент внутри блока; кэширует `blockData`, список зон `{ _id, title }`, поле `sector` / `order`.
- **Zone** — зона (`title`, `bar`, `sector`).

**Sector (layout):** обычно `blockOrder * 1000 + segOrder` (пересчёт на бэке). У зоны тоже есть `sector`.

### Stock: Row → Pallet → Pos

Физический учёт остатков на паллетах.

- **Row** — ряд; в ответе часто содержит short-список паллет.
- **Pallet** — паллета в ряду; `isDef` помечает «дефицитные» паллеты (вход для defs); `sector` — строковый сектор для сортировки pull.
- **Pos** — позиция товара на паллете (`artikul`, `quant`, `boxes`, `sklad`, кэш `palletData` / `rowData`).

## Глоссарий

| Термин                 | Значение                                                                                        |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| **artikul**            | Строковый код товара Btrade. Связь Pos/Ask/Art/Box/Media — по строке, не по ObjectId Art.       |
| **Box**                | Справочник упаковки: `artikul`, `barcodes[]`, `quants[]`. Не путать с числом `Pos.boxes`.       |
| **Art.zone**           | **Строка** (название/код зоны хранения), не обязательно ObjectId Zone. Не путать с entity Zone. |
| **sklad**              | Склад: `"pogrebi"` \| `"merezhi"` (asks/poses).                                                 |
| **pull**               | Фиксация снятия товара по заявке с конкретной паллеты (`PATCH asks/:id/pull`).                  |
| **isDef**              | Флаг паллеты: участвует в расчёте дефицитов (def poses).                                        |
| **sector (pallet)**    | Строка/число для группировки позиций на экране pulls.                                           |
| **Defs**               | Не коллекция Mongo: live-снимок `GET defs/latest`.                                              |
| **critical / limited** | Статусы дефицита: critical = sharikQuant ≤ stock quant; limited = в пределах art.limit.         |
| **asker / solver**     | Создатель заявки / исполнитель (склад). Данные кэшируются в `askerData` / `solverData`.         |
| **ObjectId**           | MongoDB id строкой в JSON (`_id`).                                                              |

## Связи, важные для UI

1. **Pos.artikul → Art.artikul** — карточка товара, лимит, картинка, btrade info.
2. **Box.artikul → Art.artikul** — скан штрихкода коробки подставляет артикул и `quants` (штук в коробке); `Pos.quant` = выбранный quant × число коробок.
3. **Art.zone (string) ↔ Zone.title / layout** — отображение зоны артикула; pulls обогащают `artZone`.
4. **Ask → pull → Pallet/Pos** — планирование снятия (`asks/:id/pull`, `asks/pulls`).
5. **Defs** читает def-позиции pogrebi + лимиты Art + открытые Ask (`existingAsk`) + остатки sharik (на бэке).

Подробные поля: [entities/](./entities/).
