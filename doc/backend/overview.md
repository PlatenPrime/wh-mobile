# Overview: HTTP и клиентские соглашения

## Base URL

`SERVER_URL` из `constants/server.ts` уже содержит trailing slash и суффикс `api/`:

```
https://btw-wh-s.up.railway.app/api/
```

Сервисы передают путь в `apiRequest` относительно `SERVER_URL`: `asks/${id}` → `/api/asks/:id`.

## HTTP-клиент mobile

- Общий клиент: `apiRequest` в `lib/api/http-client.ts` (native `fetch`, без axios).
- Ошибки: `ApiError` (`lib/api/api-error.ts`) с `status`, `message`, опционально `body` / `code`.
- Журнал сбоев: `logApiError` (`lib/api/api-error-journal.ts`) пишет только method / path / status / message — без `Authorization` и без тела login.
- Классификация для UI: `classifyApiError` (`lib/api/classify-api-error.ts`) → `forbidden` / `not_found` / `network` / `server` / `timeout` / `unauthorized` / `unknown`.
- Сетевые сбои `fetch` нормализуются в `ApiError` со `status: 0`.
- Auth: по умолчанию Bearer из auth storage если токен есть; `auth: "none"` для login/register; `auth: { token }` для `getMe` / `updateUser`.
- Опциональный `AbortSignal`; клиентский таймаут по умолчанию 15s (`DEFAULT_API_TIMEOUT_MS` в `http-client`); override через `timeoutMs` (`defs/latest` — 60s).
- Envelope unwrap: helpers в `lib/api` (`unwrapData`, `unwrapEntity`, `unwrapPaginated`, `unwrapSuccessData`, `unwrapEntityOrData`); сервисы нормализуют тело и возвращают доменные типы. `apiRequest` остаётся transport-only.

## Аутентификация

### Получение токена

1. `POST auth/login` или `POST auth/register` → `{ user, token }`.
2. `AuthProvider` кладёт в auth storage (`SecureStore` на native, `localStorage` на web):
   - `auth_token`
   - `auth_user`
3. На старте: если JWT expired → clear + logout.

Утилиты: `modules/auth/utils/storage.ts`, `modules/auth/utils/token.ts`.

### Bearer

```
Authorization: Bearer <token>
```

| Сервисы               | Поведение                                                            |
| --------------------- | -------------------------------------------------------------------- |
| `login`, `register`   | без Bearer                                                           |
| `getMe`, `updateUser` | token **обязателен** (передаётся аргументом)                         |
| Остальные             | token из auth storage; header добавляется **только если** token есть |

HTTP 401 на аутентифицированных запросах: `setUnauthorizedHandler` в `http-client` → `AuthProvider.logout()` + clear React Query. Истёкший JWT также чистится при старте / `fetchCurrentUser`.

### JWT и роли

Роли (иерархия): `PRIME (4) > ADMIN (3) > EDITOR (2) > USER (1)`.

Зеркало на клиенте: `constants/roles.ts` + `hasRole` / `hasAnyRole` в `AuthProvider`.

Бэкенд middleware: доступ если уровень пользователя **≥** минимального для маршрута. Исключения (ownership) — в [access-matrix.md](./access-matrix.md).

## Форматы ответов (envelope quirks)

Бэкенд **не** унифицирован. Wire-формы ниже; **сервисы** нормализуют их до домена до React Query / UI:

| Wire-паттерн                | Примеры (wire)                                                                                                      | Клиент после unwrap                               |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Raw array                   | `GET rows` → `RowDto[]`; `GET poses/by-pallet/:id` → `IPos[]`; `GET pallets/empty` → `IPallet[]`                    | `T[]` (без изменений)                             |
| Raw object                  | `POST poses` → `IPos`; `PUT poses/:id` → `IPos`                                                                     | `T` (`unwrapSuccessData`; принимает и `{ data }`) |
| `{ data }`                  | `GET pallets/:id`, часть pallet responses                                                                           | `T` (`unwrapData`)                                |
| `{ exists, message, data }` | `GET arts/artikul/:a`, blocks/segs one/list, `GET defs/latest`                                                      | `T \| null` (`unwrapEntity`; `null` → EmptyView)  |
| Paginated custom            | `GET arts?…` → `{ data, total, page, totalPages }`                                                                  | `PaginatedList<T>` (`unwrapPaginated`)            |
| Paginated standard          | `GET zones?…` → `{ message, data, pagination: { … } }`                                                              | тот же `PaginatedList<T>` (flatten)               |
| Stats + list                | `GET asks/by-date`, `asks/by-artikul` → `{ message, data, count, … }`                                               | meta без `message`                                |
| Nested data                 | `GET asks/pulls` → `{ message, data: { positionsBySector } }`; `GET asks/:id/pull` → `{ data: GetAskPullResponse }` | внутренний payload                                |
| Message only                | многие DELETE → `{ message }`                                                                                       | `void`                                            |
| Auth pair                   | login/me/update → `{ user, token? }`                                                                                | без изменений (AuthProvider)                      |

Fetchers: `null` / пустой ресурс → `EmptyView`; transport/`ApiError` → `ErrorView`.

## Ошибки

Типичное тело:

```json
{
  "message": "Описание",
  "errors": []
}
```

| Код | Смысл                                                     | UI (`classifyApiError`)       |
| --- | --------------------------------------------------------- | ----------------------------- |
| 0   | нет сети / transport failure (клиент)                     | `network`, retry              |
| 400 | валидация / невалидный id или query                       | `unknown`                     |
| 401 | нет/битый JWT                                             | logout → login                |
| 403 | роль ниже минимума или ownership fail                     | `forbidden`, CTA «На головну» |
| 404 | ресурс не найден (не везде: иногда 200 + `exists: false`) | `not_found` / `EmptyView`     |
| 408 | клиентский timeout (`timeoutMs`)                          | `timeout`, retry              |
| 409 | конфликт                                                  | `unknown`                     |
| 500 | сервер                                                    | `server`, retry               |

Fetchers: `error` → `ErrorView`; `exists: false` / пустой ресурс → `EmptyView` (не путать с transport error).

## Query keys (React Query)

Auth **не** через React Query. Остальные модули — см. полный список в [client-map.md](./client-map.md).

Глобальный `QueryClient` (`providers/query-provider.tsx`): `staleTime` 2 min, `gcTime` 5 min, `refetchOnWindowFocus: false`.

## Media

Публичный JPEG: `GET media/sharik/:artikul?size=prev|big` — helpers `getSmallImageUrl` / `getBigImageUrl` в `modules/arts/constants/art-image-url.ts`. JWT не нужен.
