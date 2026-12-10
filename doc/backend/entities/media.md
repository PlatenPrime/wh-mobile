# Entity: Media (Sharik images)

Не отдельный Mongo-документ в mobile. Публичный proxy JPEG артикула.

## URL

```
GET {SERVER_URL}media/sharik/{artikul}?size=prev|big
```

Helpers: `modules/arts/constants/art-image-url.ts`

| Helper                      | size   |
| --------------------------- | ------ |
| `getSmallImageUrl(artikul)` | `prev` |
| `getBigImageUrl(artikul)`   | `big`  |

Пустой/whitespace `artikul` → пустая строка URL (не бить API).

## Auth

Публично (без JWT). См. [access-matrix.md](../access-matrix.md).

## Связь

Ключ — строка `artikul` (= Art / Pos / Ask).
