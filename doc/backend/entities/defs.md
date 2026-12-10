# Entity: Defs (live calculation)

Канон: `modules/defs/api/types/dto.ts`.

**Не хранится в Mongo.** Каждый `GET defs/latest` — живой расчёт на бэке.

## GetLatestDefsResponse

```
{
  exists: boolean;
  data: Def;
  message?: string;
}
```

## Def

| Поле                | Тип                            | Смысл                        |
| ------------------- | ------------------------------ | ---------------------------- |
| `result`            | `Record<artikul, DeficitItem>` | карта дефицитов              |
| `total`             | number                         | всего артикулов в результате |
| `totalCriticalDefs` | number                         | critical                     |
| `totalLimitDefs`    | number                         | limited                      |
| `calculatedAt`      | string                         | момент расчёта               |

## DeficitItem

| Поле          | Тип                         | Смысл                                 |
| ------------- | --------------------------- | ------------------------------------- |
| `nameukr`     | string                      | из poses                              |
| `quant`       | number                      | складской остаток (def poses pogrebi) |
| `sharikQuant` | number                      | актуальный остаток sharik             |
| `difQuant`    | number                      | разница                               |
| `defLimit`    | number                      | `quant + art.limit`                   |
| `status`      | `"limited"` \| `"critical"` | см. ниже                              |
| `existingAsk` | `ExistingAsk \| null`       | открытая заявка                       |

### ExistingAsk

`_id`, `status`, `createdAt`, `askerName`, `askerId`.

## Статусы

- **critical:** `sharikQuant <= quant`
- **limited:** `quant < sharikQuant <= quant + artLimit`

## Входы на бэке (для понимания, не mobile API)

1. Def-позиции склада pogrebi (`palletData.isDef`).
2. Лимиты Art.
3. Bulk остатки sharik (`product_rests`, кэш ~1ч).
4. Открытые Ask (enrichment `existingAsk`).

Mobile: один query key `["defs","latest"]`, timeout 60s в service.
