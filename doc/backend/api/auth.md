# API: Auth

Entity: [entities/user.md](../entities/user.md). Клиент: `AuthProvider`, не React Query.

---

### POST `auth/login`

|                  |                                                                                            |
| ---------------- | ------------------------------------------------------------------------------------------ |
| **Min role**     | Публично                                                                                   |
| **Request**      | Body: `{ username: string, password: string }`                                             |
| **Response 200** | `{ user: User, token: string }`                                                            |
| **Errors**       | 400, 401, 500                                                                              |
| **Mobile**       | Service: `modules/auth/api/services/login.ts` · Caller: `AuthProvider.login` · Bearer: нет |

---

### POST `auth/register`

|                  |                                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------------ |
| **Min role**     | Публично                                                                                         |
| **Request**      | Body: `RegisterData` (`username`, `password`, `fullname`, опц. `role`, `telegram`, `photo`)      |
| **Response 2xx** | объект с `user` (далее auto-login)                                                               |
| **Errors**       | 400, 409, 500                                                                                    |
| **Mobile**       | Service: `modules/auth/api/services/register.ts` · Caller: `AuthProvider.register` · Bearer: нет |

---

### GET `auth/me/:id`

|                  |                                                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                                                         |
| **Request**      | Path: `id` (User ObjectId)                                                                                     |
| **Response 200** | `{ user: User, token?: string }`                                                                               |
| **Errors**       | 400, 401, 403, 404, 500                                                                                        |
| **Mobile**       | Service: `modules/auth/api/services/getMe.ts` · Caller: `fetchCurrentUser` · Bearer: **обязателен** (аргумент) |

---

### PUT `auth/users/:userId`

|                  |                                                                                                                 |
| ---------------- | --------------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ PRIME                                                                                                         |
| **Request**      | Path: `userId` · Body: `UpdateUserData`                                                                         |
| **Response 200** | `{ user: User, token?: string }`                                                                                |
| **Errors**       | 400, 401, 403, 404, 500                                                                                         |
| **Mobile**       | Service: `modules/auth/api/services/updateUser.ts` · Caller: `AuthProvider.updateUser` · Bearer: **обязателен** |
