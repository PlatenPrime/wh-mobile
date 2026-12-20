# API: Boxes

Entity: [entities/boxes.md](../entities/boxes.md). Types: `modules/boxes/api/types/dto.ts`.

Скан паллеты использует полный список `GET boxes/all` и локальный lookup. Остальные GET описаны как контракт бэка; отдельных mobile-сервисов для них нет.

---

### GET `boxes`

|                  |                                                                                                                        |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                                                                 |
| **Request**      | Query: `page` (default 1), `limit` (1–100, default 10), опц. `search` (артикул и `barcodes`). Сортировка `artikul` asc |
| **Response 200** | `{ message, data: BoxDto[], pagination: { page, limit, total, totalPages } }`                                          |
| **Errors**       | 400, 401, 403, 500                                                                                                     |
| **Mobile**       | Клиента нет. Сканер не пагинирует коллекцию                                                                            |

---

### GET `boxes/all`

|                  |                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                              |
| **Request**      | —                                                                                   |
| **Response 200** | `{ message, data: BoxDto[] }`. Сортировка `artikul` asc                             |
| **Errors**       | 401, 403, 500                                                                       |
| **Mobile**       | `getAllBoxes.ts` · `useAllBoxesQuery` · Key: `["boxes", "all"]` · `staleTime` 5 мин |

---

### GET `boxes/id/:id`

|                  |                             |
| ---------------- | --------------------------- |
| **Min role**     | ≥ USER                      |
| **Request**      | Path: `id` (Box ObjectId)   |
| **Response 200** | `{ message, data: BoxDto }` |
| **Errors**       | 400, 401, 403, 404, 500     |
| **Mobile**       | Клиента нет                 |

---

### GET `boxes/bar/:barcode`

|                  |                                                                               |
| ---------------- | ----------------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                        |
| **Request**      | Path: `barcode` (непустая строка). Точное совпадение в массиве `barcodes`     |
| **Response 200** | `{ message, data: BoxDto }`                                                   |
| **Errors**       | 400, 401, 403, 404, 500                                                       |
| **Mobile**       | Клиента нет. Скан ищет штрихкод в кэше `boxes/all`, без запроса на каждый код |

---

### GET `boxes/artikul/:artikul`

|                  |                                                                       |
| ---------------- | --------------------------------------------------------------------- |
| **Min role**     | ≥ USER                                                                |
| **Request**      | Path: `artikul` формата `XXXX-XXXX`. Пустой результат — `[]`, без 404 |
| **Response 200** | `{ message, data: BoxDto[] }`. Сортировка `artikul`, затем `_id`      |
| **Errors**       | 400, 401, 403, 500                                                    |
| **Mobile**       | Клиента нет. Наличие коробки артикула считается по кэшу `boxes/all`   |

---

### POST `boxes`

|                  |                                                                                                          |
| ---------------- | -------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ EDITOR                                                                                                 |
| **Request**      | Body: `CreateBoxDto` (`artikul`, `barcodes` ≥ 1 уникальный, `quants` ≥ 1 уникальное положительное число) |
| **Response 201** | `{ message, data: BoxDto }`                                                                              |
| **Errors**       | 400 (валидация, опц. `errors`), 401, 403, 404 (артикул не найден), 409 (штрихкод занят), 500             |
| **Mobile**       | `createBox.ts` · `useCreateBoxMutation` · Inv: `["boxes"]`                                               |

Артикул должен существовать в каталоге Art. Каждый штрихкод свободен во всей коллекции.

---

### PATCH `boxes/id/:id`

|                  |                                                                                                            |
| ---------------- | ---------------------------------------------------------------------------------------------------------- |
| **Min role**     | ≥ EDITOR                                                                                                   |
| **Request**      | Path: `id` · Body: `UpdateBoxDto` (`artikul?`, `barcodes?`, `quants?`) — только изменяемые поля            |
| **Response 200** | `{ message, data: BoxDto }`                                                                                |
| **Errors**       | 400, 401, 403, 404 (коробка или артикул), 409 (штрихкод занят), 500                                        |
| **Mobile**       | `updateBox.ts` · `useUpdateBoxMutation` · Inv: `["boxes"]`. Скан шлёт полный новый `barcodes` или `quants` |

---

### DELETE `boxes/id/:id`

|                  |                           |
| ---------------- | ------------------------- |
| **Min role**     | ≥ ADMIN                   |
| **Request**      | Path: `id` (Box ObjectId) |
| **Response 200** | `{ message }`             |
| **Errors**       | 400, 401, 403, 404, 500   |
| **Mobile**       | Клиента нет               |
