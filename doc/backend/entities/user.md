# Entity: User (Auth)

Канон типов: `modules/auth/api/types/index.ts`.

## User

| Поле        | Тип        | Смысл                                    |
| ----------- | ---------- | ---------------------------------------- |
| `_id`       | string     | ObjectId                                 |
| `username`  | string     | логин                                    |
| `fullname`  | string     | отображаемое имя                         |
| `role`      | `RoleType` | `PRIME` \| `ADMIN` \| `EDITOR` \| `USER` |
| `telegram?` | string     | контакт (уведомления asks)               |
| `photo?`    | string     | URL/путь аватара                         |
| `createdAt` | string     | ISO                                      |
| `updatedAt` | string     | ISO                                      |

## Request DTOs

### RegisterData

`username`, `password`, `fullname`, опционально `role`, `telegram`, `photo`.

### UpdateUserData

Опционально: `fullname`, `password`, `telegram`, `photo`.

На бэке `PUT auth/users/:userId` — **≥ PRIME**. Mobile зовёт из профиля через `AuthProvider.updateUser`.

## Связи

- **Ask.asker / Ask.solver** → User id; в заявке кэш `AskUserData` = `Pick<User, "_id" | "fullname" | "telegram" | "photo">`.
- JWT payload содержит user id и role (клиентский decode в `modules/auth/utils/token.ts`).

## Клиентское хранение

Auth storage: `auth_token`, `auth_user` (`SecureStore` на native, `localStorage` на web). Не путать с React Query — сессия живёт в `AuthProvider`.
