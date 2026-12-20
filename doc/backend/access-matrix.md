# Access matrix (только mobile surface)

Иерархия ролей: **PRIME (4) > ADMIN (3) > EDITOR (2) > USER (1)**. Запись «≥ ROLE» = уровень пользователя не ниже ROLE.

В таблицах — **только маршруты, которые вызывает mobile**. Другие маршруты тех же префиксов на бэке существуют, но сюда не входят.

## `/api/auth`

| Метод | Путь             | Auth | Доступ   |
| ----- | ---------------- | ---- | -------- |
| POST  | `/login`         | Нет  | Публично |
| POST  | `/register`      | Нет  | Публично |
| GET   | `/me/:id`        | JWT  | ≥ USER   |
| PUT   | `/users/:userId` | JWT  | ≥ PRIME  |

## `/api/media`

| Метод | Путь               | Auth | Доступ   |
| ----- | ------------------ | ---- | -------- |
| GET   | `/sharik/:artikul` | Нет  | Публично |

## `/api/arts`

| Метод | Путь                | Auth | Доступ  |
| ----- | ------------------- | ---- | ------- |
| GET   | `/`                 | JWT  | ≥ USER  |
| GET   | `/zone/:zone`       | JWT  | ≥ USER  |
| GET   | `/artikul/:artikul` | JWT  | ≥ USER  |
| GET   | `/btrade/:artikul`  | JWT  | ≥ USER  |
| PATCH | `/:id/limit`        | JWT  | ≥ ADMIN |

## `/api/asks`

| Метод  | Путь            | Auth | Доступ                                                                                                        |
| ------ | --------------- | ---- | ------------------------------------------------------------------------------------------------------------- |
| POST   | `/`             | JWT  | ≥ USER                                                                                                        |
| GET    | `/by-date`      | JWT  | ≥ USER                                                                                                        |
| GET    | `/by-artikul`   | JWT  | ≥ USER                                                                                                        |
| GET    | `/pulls`        | JWT  | ≥ USER                                                                                                        |
| GET    | `/:id/pull`     | JWT  | ≥ USER                                                                                                        |
| GET    | `/:id`          | JWT  | ≥ USER                                                                                                        |
| PATCH  | `/:id/pull`     | JWT  | ≥ EDITOR                                                                                                      |
| PATCH  | `/:id/complete` | JWT  | ≥ EDITOR                                                                                                      |
| PATCH  | `/:id/reject`   | JWT  | ≥ EDITOR                                                                                                      |
| PATCH  | `/:id/actions`  | JWT  | ≥ EDITOR                                                                                                      |
| DELETE | `/:id`          | JWT  | PRIME/ADMIN — любая заявка; иначе только владелец (`asker` == userId из JWT). USER/EDITOR без ownership → 403 |

## `/api/defs`

| Метод | Путь      | Auth | Доступ |
| ----- | --------- | ---- | ------ |
| GET   | `/latest` | JWT  | ≥ USER |

## `/api/blocks`

| Метод | Путь   | Auth | Доступ  |
| ----- | ------ | ---- | ------- |
| GET   | `/`    | JWT  | ≥ ADMIN |
| GET   | `/:id` | JWT  | ≥ ADMIN |

## `/api/segs`

| Метод | Путь                 | Auth | Доступ  |
| ----- | -------------------- | ---- | ------- |
| GET   | `/by-block/:blockId` | JWT  | ≥ ADMIN |
| GET   | `/:id`               | JWT  | ≥ ADMIN |
| GET   | `/:segId/zones`      | JWT  | ≥ ADMIN |

## `/api/zones`

| Метод  | Путь   | Auth | Доступ  |
| ------ | ------ | ---- | ------- |
| GET    | `/`    | JWT  | ≥ ADMIN |
| GET    | `/:id` | JWT  | ≥ ADMIN |
| POST   | `/`    | JWT  | ≥ ADMIN |
| PUT    | `/:id` | JWT  | ≥ ADMIN |
| DELETE | `/:id` | JWT  | ≥ PRIME |

## `/api/rows`

| Метод  | Путь            | Auth | Доступ  |
| ------ | --------------- | ---- | ------- |
| GET    | `/`             | JWT  | ≥ USER  |
| GET    | `/id/:id`       | JWT  | ≥ USER  |
| GET    | `/title/:title` | JWT  | ≥ USER  |
| POST   | `/`             | JWT  | ≥ ADMIN |
| PUT    | `/:id`          | JWT  | ≥ ADMIN |
| DELETE | `/:id`          | JWT  | ≥ PRIME |

## `/api/pallets`

| Метод  | Путь               | Auth | Доступ   |
| ------ | ------------------ | ---- | -------- |
| GET    | `/empty`           | JWT  | ≥ USER   |
| GET    | `/by-row/:rowId`   | JWT  | ≥ USER   |
| GET    | `/by-title/:title` | JWT  | ≥ USER   |
| GET    | `/:id`             | JWT  | ≥ USER   |
| POST   | `/`                | JWT  | ≥ EDITOR |
| POST   | `/move-poses`      | JWT  | ≥ EDITOR |
| PUT    | `/:id`             | JWT  | ≥ EDITOR |
| DELETE | `/:id`             | JWT  | ≥ PRIME  |
| DELETE | `/:id/poses`       | JWT  | ≥ EDITOR |
| DELETE | `/:id/empty-poses` | JWT  | ≥ EDITOR |

## `/api/poses`

| Метод  | Путь                   | Auth | Доступ   |
| ------ | ---------------------- | ---- | -------- |
| GET    | `/by-artikul/:artikul` | JWT  | ≥ USER   |
| GET    | `/by-pallet/:palletId` | JWT  | ≥ USER   |
| POST   | `/`                    | JWT  | ≥ EDITOR |
| PUT    | `/:id`                 | JWT  | ≥ ADMIN  |
| DELETE | `/:id`                 | JWT  | ≥ ADMIN  |

## `/api/boxes`

| Метод  | Путь                | Auth | Доступ   |
| ------ | ------------------- | ---- | -------- |
| GET    | `/`                 | JWT  | ≥ USER   |
| GET    | `/all`              | JWT  | ≥ USER   |
| GET    | `/id/:id`           | JWT  | ≥ USER   |
| GET    | `/bar/:barcode`     | JWT  | ≥ USER   |
| GET    | `/artikul/:artikul` | JWT  | ≥ USER   |
| POST   | `/`                 | JWT  | ≥ EDITOR |
| PATCH  | `/id/:id`           | JWT  | ≥ EDITOR |
| DELETE | `/id/:id`           | JWT  | ≥ ADMIN  |
