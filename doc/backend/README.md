# Backend documentation (mobile surface)

Самодостаточный контракт API и доменной модели для **мобильного приложения**. Пакет рассчитан на вынос `mobile/` в отдельный репозиторий: здесь есть всё, чем приложение реально пользуется сейчас.

## Как читать

1. [overview.md](./overview.md) — base URL, JWT, роли, envelopes, ошибки.
2. [domain-model.md](./domain-model.md) — ER, глоссарий, две иерархии (layout / stock).
3. [client-map.md](./client-map.md) — быстрый индекс: endpoint ↔ service ↔ hook ↔ queryKey.
4. [access-matrix.md](./access-matrix.md) — RBAC **только** для mobile-маршрутов.
5. [entities/](./entities/) — сущности и поля (канон = mobile DTO).
6. [api/](./api/) — HTTP-карточки по модулям.

## Scope

| Префикс `/api/`         | Mobile module                             | Детали                             |
| ----------------------- | ----------------------------------------- | ---------------------------------- |
| `auth/*`                | `modules/auth`                            | login, register, me, update user   |
| `arts/*`                | `modules/arts`                            | list, zone, artikul, btrade, limit |
| `asks/*`                | `modules/asks`                            | CRUD lifecycle + pull              |
| `blocks/*`, `segs/*`    | `modules/blocks`                          | чтение layout                      |
| `zones/*`               | `modules/zones`                           | CRUD зон                           |
| `rows/*`                | `modules/rows`                            | ряды                               |
| `pallets/*`             | `modules/pallets`                         | паллеты + move/clear               |
| `poses/*`               | `modules/poses`                           | позиции                            |
| `boxes/*`               | `modules/boxes`                           | справочник коробок, скан паллеты   |
| `defs/latest`           | `modules/defs`                            | живой расчёт дефицитов             |
| `media/sharik/:artikul` | `modules/arts/constants/art-image-url.ts` | JPEG proxy                         |

## OUT OF SCOPE

Не документируем и не ищем в mobile: `kasks`, `dels`, `events`, `constants`, `pallet-groups`, competitor/SKU stack (`skus`, `skugrs`, slices, reports), `apitasks`, `excel-jobs`, `browser/*` (кроме косвенного использования бэком в defs), admin-only arts/zones export (410), bulk poses и прочие маршруты бэка, которых нет в `modules/*/api/services`.

## Источник истины

| Вопрос                    | Приоритет                                                                 |
| ------------------------- | ------------------------------------------------------------------------- |
| Какой URL бьёт приложение | код `modules/*/api/services/**`                                           |
| Форма ответа / поля       | `modules/*/api/types/**` (DTO)                                            |
| Min role                  | [access-matrix.md](./access-matrix.md) (вырезка из backend access-matrix) |
| Смысл домена              | [entities/](./entities/) + [domain-model.md](./domain-model.md)           |

При конфликте описаний с устаревшими markdown монорепо — **код mobile services/types**.

## Base URL

См. `constants/server.ts`:

- Prod: `https://btw-wh-s.up.railway.app/api/`
- Local (закомментирован): `http://localhost:3232/api/`

Все пути в доках — **относительно** `/api/` (например `asks/:id` → полный URL `…/api/asks/:id`).
