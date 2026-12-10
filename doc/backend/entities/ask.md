# Entity: Ask

Канон: `modules/asks/api/types/dto.ts`.

## AskDto

| Поле                      | Тип                        | Смысл                             |
| ------------------------- | -------------------------- | --------------------------------- |
| `_id`                     | string                     | ObjectId                          |
| `artikul`                 | string                     | запрашиваемый товар               |
| `nameukr?`                | string                     | название                          |
| `quant?`                  | number                     | сколько нужно                     |
| `com?`                    | string                     | комментарий                       |
| `sklad?`                  | `"pogrebi"` \| `"merezhi"` | склад                             |
| `zone?`                   | string                     | зона (строка)                     |
| `asker`                   | string                     | User ObjectId                     |
| `askerData`               | `AskUserData`              | кэш создателя                     |
| `solver?`                 | string                     | User ObjectId исполнителя         |
| `solverData?`             | `AskUserData`              | кэш исполнителя                   |
| `status`                  | `AskStatus`                | см. ниже                          |
| `pullQuant?`              | number                     | суммарно снято                    |
| `pullBox?` / `pullBoxes?` | number                     | снятые коробки (legacy + current) |
| `events`                  | `AskEvent[]`               | история                           |
| `actions?`                | string[]                   | чеклист действий                  |
| `createdAt` / `updatedAt` | string                     | ISO                               |

### AskStatus

`"new" | "processing" | "completed" | "rejected" | "fail" | "solved"`

Типичный поток UI: `new` → (`processing`) → `completed` | `rejected`.

### AskEvent

| Поле           | Тип                                            |
| -------------- | ---------------------------------------------- |
| `eventName`    | `"create" \| "pull" \| "complete" \| "reject"` |
| `date`         | string                                         |
| `userData`     | `AskUserData`                                  |
| `pullDetails?` | `{ palletData: { _id, title }, quant, boxes }` |

## Pull planning (не Ask document)

Ответы `asks/:id/pull` и `asks/pulls` отдают позиции склада, обогащённые под снятие:

### IPositionForPull

Расширяет `IPos`: `palletData` (+ `isDef`, `sector?`), `plannedQuant`, `artZone`.

### GetAskPullResponse

`isPullRequired`, `positions`, `remainingQuantity`, `status` (`process` \| `satisfied` \| `no_poses` \| `finished`), `message`.

### Pulls page

`IPositionForPullsPage` = pull-позиция + `askId`, `askArtikul`, `askQuant`, `askRemainingQuantity`; группировка `positionsBySector: { sector, positions }[]`.

## Request bodies (в mutation services)

- **CreateAskRequest:** `artikul`, `askerId`, опц. `nameukr`, `quant`, `com`, `sklad`, `zone`
- **PullAskRequest:** `solverId`, `action`, `pullAskData: { palletData, quant, boxes }`
- **Complete/Reject:** `{ solverId }`
- **UpdateAskActionsRequest:** см. `updateAskActionsById.ts`

## Связи

- User (asker/solver), Art (artikul), Pallet/Pos через pull.
- Создание/complete/reject/delete инвалидируют `defs/latest`.
