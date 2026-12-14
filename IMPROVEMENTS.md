# IMPROVEMENTS

Дорожная карта мобильного склада BTW (`btw-mobile`, version `2.2.10`). Это список работ, а не описание уже сделанного. Код приложения этим файлом не меняется.

Шаги написаны по текущему дереву: Expo 58, React Native 0.88, Expo Router, TanStack Query, React Hook Form, Zod, NativeWind. Домен — каталог артикулов, карта склада (блок → сегмент → зона), физический учёт (ряд → паллета → позиция), заявки, снятие (pull) и живые дефициты. Канон домена: [doc/backend/domain-model.md](doc/backend/domain-model.md).

Как читать шаг: номер, что сделать, зачем это складу, куда смотреть в коде. Порядок внутри группы — от фундамента к экрану. Группы можно брать параллельно, кроме серии поиска по этикетке: шаги 13–24 опираются на единый `GET arts?search=` (шаг 13) и поле `bar` в типе артикула (шаг 6).

## Что есть сейчас

Артикул открывается по бизнес-ключу `artikul` на маршруте [app/(tabs)/arts/[artikul].tsx](<app/(tabs)/arts/[artikul].tsx>). Список ищет текст через `GET arts?search=` в [modules/arts/api/services/queries/getArtsByParams.ts](modules/arts/api/services/queries/getArtsByParams.ts). Поле ввода — [modules/arts/components/shared/search-panel/SearchPanel.tsx](modules/arts/components/shared/search-panel/SearchPanel.tsx). Отдельного эндпоинта и инпута «только штрихкод» нет и не планируется: сервер уже матчит название и `Art.bar` тем же `search`.

В [modules/arts/api/types/dto.ts](modules/arts/api/types/dto.ts) у `ArtDto` есть `artikul`, `nameukr`, `namerus`, строка `zone`, опциональные `bar`, `limit` и `marker`, снимок `btradeStock`. Штрихкод `bar` у зоны — другое поле: число в [modules/zones/api/types/dto.ts](modules/zones/api/types/dto.ts). Сканер камеры в зависимостях не подключён, в [app.json](app.json) нет разрешения камеры. Scheme deep link уже есть: `mobile`.

На складе этикетка — самый быстрый ключ к товару. Нужна одна иконка камеры у поля поиска: скан подставляет код в ту же строку, что и ручной ввод.

Ручной ввод и камера сходятся в один `search`:

```mermaid
flowchart LR
  typeIn["SearchPanel text"] --> searchApi["GET arts?search="]
  cameraBtn["Camera icon"] --> scanner["Scanner screen"]
  scanner --> insert["setSearch normalized code"]
  insert --> searchApi
  searchApi --> list["Arts list 0/1/N"]
```

---

## Надёжность и контракт API

### 1. Общий HTTP-клиент

Собрать один клиент: `SERVER_URL`, заголовок Bearer если токен есть, разбор тела, `AbortSignal`, ошибка с кодом ответа. Сейчас каждый сервис повторяет `fetch`, `res.text()` и `JSON.parse`. Точка входа для образца — [modules/arts/api/services/queries/getArtsByParams.ts](modules/arts/api/services/queries/getArtsByParams.ts), обзор расхождений — [doc/backend/overview.md](doc/backend/overview.md).

Зачем: правка авторизации и таймаута иначе расходится по десяткам файлов, и штрихкод-запрос родится сразу кривым.

### 2. Любой 401 ведёт на экран входа — DONE

Истёкший JWT на любом запросе очищает сессию и открывает login. Реализовано: `setUnauthorizedHandler` в [lib/api/http-client.ts](lib/api/http-client.ts) (пропуск `auth: "none"`, дедуп параллельных 401) → `logout()` + `queryClient.clear()` в [modules/auth/providers/auth-provider/auth-provider.tsx](modules/auth/providers/auth-provider/auth-provider.tsx). Коды 401 по-прежнему в [modules/auth/types/errors.ts](modules/auth/types/errors.ts).

Зачем: смена на полу не должна видеть «Failed to fetch arts», когда сессия уже умерла.

### 3. Развести 403, пустой ресурс, сеть и 5xx — DONE

Отдельные состояния: нет прав, ресурс не найден или `exists: false`, нет сети, сервер недоступен. Реализовано: `classifyApiError` в [lib/api/classify-api-error.ts](lib/api/classify-api-error.ts); сетевые сбои → `ApiError(0)` в [lib/api/http-client.ts](lib/api/http-client.ts); UI через `ErrorView` / `EmptyView`. API 403 показывает «Доступ заборонено» + «На головну»; `/forbidden` остаётся для route guards. 401 по-прежнему logout (пункт 2).

Зачем: человек отличает «вам нельзя» от «сервер лёг» и знает, что нажимать.

### 4. Общие пустое состояние, ошибка и повтор — DONE

Один [components/error-view/ErrorView.tsx](components/error-view/ErrorView.tsx) и один [components/empty-view/EmptyView.tsx](components/empty-view/EmptyView.tsx) с кнопкой повтора во всех module fetchers. Паттерн: loading → skeleton → `error` → ErrorView → `exists: false` / пусто → EmptyView → container. Описано в [doc/DEVELOPMENT_GUIDE.md](doc/DEVELOPMENT_GUIDE.md).

Зачем: пустая выдача поиска по этикетке не изобретает четвёртый способ сказать «не найдено».

### 5. Один слой конвертов ответа — DONE

Нормализовать формы тела до доменного типа внутри клиента из шага 1: голый массив (`GET rows`, позиции паллеты), `{ data }`, `{ exists, message, data }`, пагинация артикулов `{ data, total, page, totalPages }`, пагинация зон с `pagination`. Таблица конвертов — в [doc/backend/overview.md](doc/backend/overview.md).

Реализовано: helpers в `lib/api` (`unwrapData`, `unwrapEntity` → `null`, `unwrapPaginated` → `PaginatedList`, `unwrapSuccessData`, `unwrapEntityOrData`); сервисы возвращают домен; fetchers мапят `null` → `EmptyView`. Auth envelopes без изменений.

Зачем: экран не должен знать, завернул ли бэкенд артикул. Поиск по `bar` вернёт тот же `ArtDto`, что и поиск по `artikul`.

### 6. Поле `bar` в типе артикула — DONE

`bar?: string` уже в [modules/arts/api/types/dto.ts](modules/arts/api/types/dto.ts) и в [doc/backend/entities/art.md](doc/backend/entities/art.md). У зоны `bar` — число в своём DTO; это другой объект. Не смешивать с `Art.bar`.

Зачем: без поля в типе камера и поле поиска не к чему привязаны при показе кода на карточке (шаг 24).

### 7. Фабрики ключей React Query — DONE

Вынести ключи модулей в функции. Правка лимита инвалидирует `["art", { artikul }]` и `["arts"]` в [modules/arts/api/hooks/mutations/useUpdateArtLimitMutation.tsx](modules/arts/api/hooks/mutations/useUpdateArtLimitMutation.tsx), а список живёт на `["arts-infinite", …]` в [modules/arts/api/hooks/queries/useArtsInfiniteQuery.tsx](modules/arts/api/hooks/queries/useArtsInfiniteQuery.tsx). Префикс `["arts"]` этот ключ не задевает.

Зачем: после смены лимита и поиска по этикетке список и карточка показывают одно и то же.

### 8. Политика повторов запросов — DONE

Повторять сеть и 5xx, не повторять 4xx, включить обновление при возврате сети. Реализовано: `shouldRetryQuery` в [lib/api/should-retry.ts](lib/api/should-retry.ts); в [providers/query-provider.tsx](providers/query-provider.tsx) — `retry` + `refetchOnReconnect: true`; online state через NetInfo в [providers/react-query-online-manager.ts](providers/react-query-online-manager.ts).

Зачем: обрыв Wi-Fi на складе не требует перезапуска приложения.

### 9. Таймаут на каждый запрос — DONE

Общий таймаут с текстом «сервер не ответил», не только 60 секунд у дефицитов. Реализовано: дефолт 15s (`DEFAULT_API_TIMEOUT_MS`) и UA-сообщение в [lib/api/http-client.ts](lib/api/http-client.ts); `defs/latest` оставляет 60s в [modules/defs/api/services/queries/getLatestDefs.ts](modules/defs/api/services/queries/getLatestDefs.ts).

Зачем: поиск по штрихкоду не висит молча, пока человек уже сканирует следующую этикетку.

### 10. Журнал ошибок без токена — DONE

Логировать метод, путь, статус и сообщение. Заголовок `Authorization` и тело login туда не попадают. Токен лежит в SecureStore, см. [modules/auth/utils/token.ts](modules/auth/utils/token.ts) и обзор в [doc/backend/overview.md](doc/backend/overview.md).

Реализовано: `logApiError` в [lib/api/api-error-journal.ts](lib/api/api-error-journal.ts) (allowlist `method` / `path` / `status` / `message`); вызов из [lib/api/http-client.ts](lib/api/http-client.ts) перед throw HTTP / timeout / network.

Зачем: разбор сбоев на смене не превращает JWT в текст в логе устройства.

### 11. Починить руководство под фактический стек — DONE

[doc/DEVELOPMENT_GUIDE.md](doc/DEVELOPMENT_GUIDE.md) писал Expo ~54, React Native 0.81 и Expo Router ~6. [package.json](package.json) — Expo ~58.1, React Native 0.88, Expo Router ~58. Рабочий UI — каталог `components/themed`.

Реализовано: в [doc/DEVELOPMENT_GUIDE.md](doc/DEVELOPMENT_GUIDE.md) пины стека сверены с [package.json](package.json) (Expo ~58 / RN 0.88 / Router ~58 и deps); устаревшие ссылки на `components/ui` заменены на `components/themed`; Android-секция — SDK 58 и Node ≥ 22.

Зачем: следующий шаг карты не реализуют по устаревшей инструкции.

### 12. Убрать `as any` у переходов — DONE

Переходы склада идут строкой с приведением, например `router.push(\`/(tabs)/warehouse/${route}\` as any)`в [app/(tabs)/warehouse/index.tsx](app/(tabs)/warehouse/index.tsx) и такой же приём в [modules/blocks/components/cards/zone-by-segment-card/ZoneBySegmentCardView.tsx](modules/blocks/components/cards/zone-by-segment-card/ZoneBySegmentCardView.tsx).`typedRoutes` в [app.json](app.json) уже включены.

Реализовано: меню склада — литеральные `href`; динамические переходы (зоны, ряды, блоки, сегменты, паллеты) — `router.push({ pathname, params })` без `as any`.

Зачем: маршрут `/(tabs)/warehouse/zones/[id]` сразу попадает в типы, и опечатка в пути ловится до сборки.

---

## Поиск артикула: единый search и сканер в поле

Серия 13–24 — один сценарий каталога. Ручной ввод и камера пишут в одно поле поиска и один `GET arts?search=`. Отдельный эндпоинт, отдельный инпут «только штрихкод» и маршрут `/arts/bar/[bar]` не вводим. Штрихкод зоны в эту серию не входит: он живёт в шаге 54.

### 13. Зафиксировать контракт единого `search` — DONE

Единственный поисковый вход артикулов — `GET arts?search=` из [doc/backend/api/arts.md](doc/backend/api/arts.md). Сервер матчит артикул, название и `Art.bar` (не `Zone.bar`). Отдельный `GET arts/bar/:bar` и query `bar=` **не делаем**. Ответ — тот же список, что у обычного поиска: `ArtsDto` `{ data, total, page, totalPages }`. Ноль, один или несколько совпадений — это страницы списка, не отдельный envelope `{ exists, data }`.

Реализовано: контракт в [doc/backend/api/arts.md](doc/backend/api/arts.md); клиентский вход — [getArtsByParams.ts](modules/arts/api/services/queries/getArtsByParams.ts) с query `search`, без отдельного bar-эндпоинта.

Зачем: клиент не гадает, куда слать этикетку, и не плодит второй контракт рядом с уже работающим `search`.

### 14. Клиентский вход один — `getArtsByParams` — DONE

Не добавлять `getArtByBar` и ключ `art-by-bar`. Список и поиск остаются на [getArtsByParams.ts](modules/arts/api/services/queries/getArtsByParams.ts) и [useArtsInfiniteQuery.tsx](modules/arts/api/hooks/queries/useArtsInfiniteQuery.tsx). Карточка по `artikul` по-прежнему [getOneArtByArtikul](modules/arts/api/services/queries/getOneArtByArtikul.ts) после выбора из списка.

Реализовано: единственный список — `getArtsByParams` / `useArtsInfiniteQuery` и ключи [`artsKeys`](modules/arts/api/hooks/queryKeys.ts) без `art-by-bar`; `getArtByBar` не добавлен. Карточка — только после выбора из списка через `getOneArtByArtikul`.

Зачем: сканер, ручной ввод и пагинация делят один кэш списка.

### 15. Без маршрута `/arts/bar/[bar]` — DONE

Не создавать `app/(tabs)/arts/bar/[bar].tsx` и не вешать deep link `mobile://arts/bar/<код>`. Deep link scheme `mobile` в [app.json](app.json) остаётся для других экранов. Этикетка открывает каталог через поиск, карточка — через существующий `arts/[artikul]`.

Реализовано: в [app/(tabs)/arts](<app/(tabs)/arts>) только `index`, `dashboard`, `update`, `utils`, `[artikul]`; маршрута `bar/[bar]` и deep link `mobile://arts/bar/...` нет. Scheme `mobile` в [app.json](app.json) без изменений.

Зачем: один путь «нашёл в списке → открыл карточку», без второго URL-контракта.

### 16. Ноль, один и несколько — через список — DONE

Пустая выдача — empty из шага 4 и то же поле поиска. Один или несколько совпадений — грид каталога; человек сам открывает нужную карточку. Отдельный резолвер «молча открыть первый артикул по bar» не нужен.

Реализовано: пустая выдача — [EmptyView](components/empty-view/EmptyView.tsx) в [ArtsGridView.tsx](modules/arts/components/lists/arts-grid/ArtsGridView.tsx); [SearchPanel](modules/arts/components/shared/search-panel/SearchPanel.tsx) остаётся в контейнере. Один/несколько — грид; авто-открытие первого совпадения по `bar` не добавлено.

Зачем: повтор штрихкода у разных товаров не открывает чужую карточку без выбора.

### 17. Ручной ввод = тот же `search` state — DONE

Любая строка в [SearchPanel](modules/arts/components/shared/search-panel/SearchPanel.tsx) (название, артикул, штрихкод) идёт в `search` владельца [ArtsFetcher](modules/arts/components/fetchers/arts-fetcher/ArtsFetcher.tsx). Ветки «распознали bar → `router.push`» нет.

Реализовано: `search` / `setSearch` в [ArtsFetcher](modules/arts/components/fetchers/arts-fetcher/ArtsFetcher.tsx); [SearchPanel](modules/arts/components/shared/search-panel/SearchPanel.tsx) пишет туда же через `onSearchChange`. Ветки «распознали bar → `router.push`» нет.

Зачем: кто вписал код руками и кто отсканировал, видят один и тот же список.

### 18. Нормализация кода перед вставкой в поиск — DONE

Общая функция: trim, убрать пробелы и переносы. Вызывать при успехе скана (шаг 22), до `onSearchChange`. Маски артикула `^\d{8}$` и `^\d{4}-\d{4}$` в схемах заявки и позиции ([create-ask-form/schema.ts](modules/asks/components/forms/create-ask-form/schema.ts), [create-pos-form/schema.ts](modules/poses/components/forms/create-pos-form/schema.ts)) каталожный `search` не ограничивают.

Реализовано: [normalize-bar.ts](modules/arts/logic/normalize-bar.ts) (`normalizeBar`: trim + удаление `\s`). Вызов при успехе скана — на шаге 22, до `onSearchChange`. Маски артикула из ask/pos схем каталожный `search` не ограничивают; на `SearchPanel.onChangeText` нормализация не повешена.

Зачем: сканер и клавиатура присылают один код с разным мусором, а поиск не ломается на пробелах.

### 19. Разрешение камеры — DONE

Подключить `expo-camera`. В [app.json](app.json) добавить плагин и тексты разрешения: зачем складу камера на iOS и Android. Разрешение спрашивать в момент открытия сканера, не на первом запуске приложения.

Реализовано: `expo-camera` `~58.0.15`; плагин в [app.json](app.json) (`cameraPermission` UA, без mic, `barcodeScannerEnabled`); хук [use-camera-permission.ts](modules/arts/hooks/use-camera-permission.ts) — статус без автозапроса, `ensurePermission` / `requestPermission` для открытия сканера (шаг 20).

Зачем: без записи в манифест сборка EAS не получит камеру, даже если экран написан.

### 20. Экран сканера — DONE

Полноэкранное превью, рамка зоны чтения, переключатель вспышки, haptic через уже подключённый `expo-haptics` (его использует [components/haptic-tab.tsx](components/haptic-tab.tsx)). По успешному чтению возвращает строку вызывающему и закрывается; в API сам не ходит. Повтор того же кода подряд не срабатывает второй раз, пока экран не закрыли. Закрытие возвращает на каталог с полем поиска.

Реализовано: полноэкранный `Modal` [BarcodeScanner](modules/arts/components/barcode-scanner/BarcodeScanner.tsx) — `CameraView`, рамка, `enableTorch`, `Haptics.notificationAsync(Success)`. Успех отдаёт сырую строку в `onScan` и закрывается; API и `router` сканер не вызывает. Повтор того же `data` глушит [shouldAcceptScan](modules/arts/logic/should-accept-scan.ts), пока модалку не закрыли.

Зачем: на складе сканируют сериями, и двойное срабатывание не должно дважды дёргать поиск.

### 21. Форматы этикеток по образцам — DONE

Зафиксировать список форматов по реальным этикеткам товара, минимум EAN-13, EAN-8 и Code 128. QR включать только если в него кладут значение `Art.bar`, а не ссылку на сайт. Список хранить рядом со сканером, не размазывать по экранам.

Реализовано: [barcode-scan-formats.ts](modules/arts/components/barcode-scanner/barcode-scan-formats.ts) — `ean13`, `ean8`, `code128`. QR нет: образцов, где в QR лежит `Art.bar`, нет. Список читает только сканер.

Зачем: сканер, который читает всё подряд, принимает штрихкод полки и штрихкод коробки за товар.

### 22. Скан вставляет код в поле поиска — DONE

Успешное чтение: нормализация (шаг 18) → `onSearchChange(normalized)` у [SearchPanel](modules/arts/components/shared/search-panel/SearchPanel.tsx) / [ArtsFetcher](modules/arts/components/fetchers/arts-fetcher/ArtsFetcher.tsx). Не `router.push` и не отдельный API-вызов из сканера.

Реализовано: [ArtsContainerView](modules/arts/components/containers/arts-container/ArtsContainerView.tsx) на `onScan` вызывает `normalizeBar`, затем `onSearchChange`. Пустая строка после нормализации поиск не меняет. `router.push` и отдельного запроса из сканера нет.

Зачем: баг «что делать с кодом» чинится в одном месте — в том же state, что и ручной ввод.

### 23. Одна кнопка-иконка камеры у поиска артикулов — DONE

Иконка камеры рядом с [SearchPanel](modules/arts/components/shared/search-panel/SearchPanel.tsx) на экране артикулов. В этой серии **не** добавлять кнопки на главную ([QuickAccessPanel](components/shared/quick-access-panel/QuickAccessPanel.tsx)) и в формы заявки/позиции.

Реализовано: иконка только в [ArtsContainerView](modules/arts/components/containers/arts-container/ArtsContainerView.tsx), справа от поиска. Нажатие зовёт `ensurePermission` из [use-camera-permission.ts](modules/arts/hooks/use-camera-permission.ts); без доступа модалка не открывается, показывается «Немає доступу до камери». В `SearchPanel` кнопку не клали — панель общая с зонами.

Зачем: сканируют из каталога в то же поле, куда печатают; без второго и третьего входа с другим поведением.

### 24. `bar` виден на карточке и в сетке — DONE

Показать штрихкод на [modules/arts/components/cards/art-detail-card/ArtDetailCardView.tsx](modules/arts/components/cards/art-detail-card/ArtDetailCardView.tsx) и на [modules/arts/components/cards/arts-grid-card/ArtsGridCardView.tsx](modules/arts/components/cards/arts-grid-card/ArtsGridCardView.tsx). Длинное нажатие копирует код. Пустое поле — текст «штрихкод не задан», не прочерк, который можно принять за ноль.

Реализовано: [ArtBar](modules/arts/components/elements/art-bar/ArtBar.tsx) — показ `bar` или «штрихкод не задан», long press копирует через `expo-clipboard` + haptic. Подключён в детальной карточке и в сетке (`bar` прокинут из [ArtsGridCard](modules/arts/components/cards/arts-grid-card/ArtsGridCard.tsx)).

Зачем: после скана человек сверяет, что в выдаче тот же код, что на этикетке.

---

## Навигация

### 25. Глобальный поиск с главной

Одна строка на [app/(tabs)/index.tsx](<app/(tabs)/index.tsx>): артикул открывает карточку, штрихкод и название ведут в каталог с тем же `search` (серия 13–24), название паллеты и ряда — свои экраны. Сейчас главная — логотип и [QuickAccessPanel](components/shared/quick-access-panel/QuickAccessPanel.tsx).

Зачем: смена не выбирает таб до того, как поняла, что именно у неё в руках.

### 26. Недавние артикулы и последние сканы

Хранить короткие списки в AsyncStorage и показывать чипсами на главной. Туда попадает `artikul`, название и `bar`, не весь `ArtDto`. Токен в этот список не писать (шаг 98).

Зачем: повторный обход тех же позиций не требует нового скана и нового поиска.

### 27. Хлебные крошки двух иерархий

Ряд → паллета → позиция и блок → сегмент → зона в шапке стеков [app/(tabs)/warehouse/_layout.tsx](<app/(tabs)/warehouse/_layout.tsx>). Сейчас у экранов свой `PageLayout` и заголовок без пути наверх по смыслу, хотя жест назад есть.

Зачем: с паллеты видно, в каком ряду она лежит, без запоминания стека.

### 28. Убрать пустые экраны артикулов

[app/(tabs)/arts/dashboard.tsx](<app/(tabs)/arts/dashboard.tsx>) и [app/(tabs)/arts/utils.tsx](<app/(tabs)/arts/utils.tsx>) показывают заглушку, у utils заголовок на английском «Arts Utils». Либо удалить маршруты из [app/(tabs)/arts/_layout.tsx](<app/(tabs)/arts/_layout.tsx>), либо наполнить их реальным содержимым. Пустой экран в стеке не оставлять.

Зачем: deep link и кнопка «назад» не выбрасывают на пустую страницу.

### 29. Жест назад Android

Включить `predictiveBackGestureEnabled` и пройти стеки склада, артикула, сканера и заявки. Сейчас в [app.json](app.json) жест выключен. Сканер из шага 20 закрывается этим жестом, не оставляя камеру включённой.

Зачем: системный назад на телефоне склада совпадает с тем, как человек закрывает любой другой экран.

### 30. Deep links на артикул, паллету и заявку

Scheme `mobile` из [app.json](app.json): карточка артикула, паллета `warehouse/pallets/[palletId]`, заявка `refiling/asks/[id]`. Ссылки собирать из идентификаторов, которые уже в маршрутах [app/(tabs)/warehouse/_layout.tsx](<app/(tabs)/warehouse/_layout.tsx>) и [app/(tabs)/refiling/asks/[id].tsx](<app/(tabs)/refiling/asks/[id].tsx>). Deep link на штрихкод артикула не вводим (шаг 15).

Зачем: сменщик отправляет коллеге конкретную паллету, а не путь «таб Склад, потом ряды».

### 31. Один контракт действий в шапке

Общий тип «кнопки справа в `PageLayout`»: подпись, роль, подтверждение. Сейчас отдельные слоты у зон, рядов, паллет и заявок, например [modules/zones/components/actions/zone-detail-header-actions/ZoneDetailHeaderActions.tsx](modules/zones/components/actions/zone-detail-header-actions/ZoneDetailHeaderActions.tsx) и [modules/asks/components/actions/ask-header-actions](modules/asks/components/actions/ask-header-actions). Сканер артикула в этой серии живёт у [SearchPanel](modules/arts/components/shared/search-panel/SearchPanel.tsx) (шаг 23), не в шапке карточки; новые действия шапки всё равно садятся в общий слот рядом с [ArtHeaderActions](modules/arts/components/actions/art-header-actions/ArtHeaderActions.tsx).

Зачем: новое действие не плодит ещё один способ повесить иконку в шапку.

### 32. Sidebar перекрывает tab bar, а не схлопывает его

В [app/(tabs)/_layout.tsx](<app/(tabs)/_layout.tsx>) открытый sidebar ставит tab bar в `height: 0` и `overflow: hidden`. Заменить на перекрытие контента, чтобы высота экрана не прыгала. Состояние sidebar — [components/layout/sidebar/SidebarProvider](components/layout/sidebar/SidebarProvider).

Зачем: открытие меню не дёргает список и не сбрасывает жест скролла.

### 33. Пустой склад для роли без пунктов

На [app/(tabs)/warehouse/index.tsx](<app/(tabs)/warehouse/index.tsx>) ряды видны роли USER, зоны и блоки — только ADMIN. Если после фильтра пунктов не осталось, показать текст, какая роль нужна, а не пустую колонку. Роли: `PRIME > ADMIN > EDITOR > USER` в [doc/backend/overview.md](doc/backend/overview.md).

Зачем: новый пользователь не думает, что склад пуст.

### 34. Возврат на таб сохраняет скролл

Повторное нажатие на таб уже обрабатывается `useTabPressHandler` в [app/(tabs)/_layout.tsx](<app/(tabs)/_layout.tsx>). Дополнить сохранением смещения списка артикулов, рядов и заявок. Уход в карточку и назад не поднимает список в начало.

Зачем: после просмотра артикула человек продолжает список с того же места.

---

## Каталог артикулов

### 35. Дебаунс поиска не потерять и показать ожидание

Поиск артикулов уже ждёт 500 мс в [modules/arts/api/hooks/queries/useArtsInfiniteQuery.tsx](modules/arts/api/hooks/queries/useArtsInfiniteQuery.tsx), зоны — столько же в [modules/zones/api/hooks/queries/useZonesQuery.tsx](modules/zones/api/hooks/queries/useZonesQuery.tsx). Шаг: оставить этот интервал при выносе общего клиента и показать в поле, что запрос ещё не ушёл. Поиск в переносе позиций сейчас на 300 мс в [modules/pallets/components/dialogs/move-pallet-poses-form/MovePalletPosesForm.tsx](modules/pallets/components/dialogs/move-pallet-poses-form/MovePalletPosesForm.tsx) — выровнять к тем же 500 мс.

Зачем: общий клиент из шага 1 легко сбивает дебаунс, и список начинает бить API на каждый символ.

### 36. Подсветка совпадения

В сетке подсвечивать кусок `artikul`, `nameukr` и `namerus`, который совпал с `search`. Карточка — [modules/arts/components/cards/arts-grid-card/ArtsGridCardView.tsx](modules/arts/components/cards/arts-grid-card/ArtsGridCardView.tsx).

Зачем: при коротком запросе видно, почему строка попала в выдачу.

### 37. Фильтры каталога

Зона, наличие лимита, маркер, нулевой `btradeStock.value`. Фильтры уже предусмотрены типом `filters` в [getArtsByParams](modules/arts/api/services/queries/getArtsByParams.ts) и ключом infinite-query, но экран их не выставляет. Рядом с поиском, по образцу сортировки зон в [modules/zones/components/controls/zones-controls/ZonesControls.tsx](modules/zones/components/controls/zones-controls/ZonesControls.tsx).

Зачем: «товары зоны без лимита» не решаются прокруткой всего каталога.

### 38. Сортировка каталога

Артикул, название, остаток Btrade, зона. Параметры уходят в тот же query, что фильтры шага 37. Направление как у зон: `asc` / `desc`.

Зачем: обход зоны и поиск нулевых остатков не зависят от порядка, который вернул сервер по умолчанию.

### 39. Строка зоны ведёт на layout

Если `Art.zone` совпала с `Zone.title`, карточка артикула открывает зону `warehouse/zones/[id]`. Строка зоны — не ObjectId, это зафиксировано в [doc/backend/entities/art.md](doc/backend/entities/art.md). Несовпадение не рисует мёртвую ссылку: текст остаётся текстом, дыры собирает шаг 56.

Куда вешать ссылку: [modules/arts/components/elements/art-zone/ArtZone.tsx](modules/arts/components/elements/art-zone/ArtZone.tsx).

Зачем: с товара сразу видно место на карте склада.

### 40. Дата снимка остатка Btrade

`btradeStock.date` показывать языком смены («сьогодні, 14:20»), старый снимок подсвечивать. Поле есть в `BtradeStockDto` в [modules/arts/api/types/dto.ts](modules/arts/api/types/dto.ts). Живые цена и количество — отдельный запрос [modules/arts/api/services/queries/getBtradeArtDataByArtikul.ts](modules/arts/api/services/queries/getBtradeArtDataByArtikul.ts), его дату не путать с датой снимка.

Зачем: решение «добрать товар» не опирается на остаток прошлой недели, который выглядит как сегодняшний.

### 41. Лимит и пороги дефицита — одни и те же

Править лимит может роль не ниже ADMIN, как уже требует `PATCH arts/:id/limit` в [doc/backend/api/arts.md](doc/backend/api/arts.md). Форма — [modules/arts/components/forms/update-art-limit-form/UpdateArtLimitForm.tsx](modules/arts/components/forms/update-art-limit-form/UpdateArtLimitForm.tsx). Подписи limited и critical на карточке совпадают с экраном дефицитов: critical — остаток витрины не выше складского, limited — в пределах `art.limit` ([doc/backend/domain-model.md](doc/backend/domain-model.md)).

Зачем: цифра лимита на артикуле и бейдж на дефицитах не спорят друг с другом.

### 42. Позиции артикула по складу и ряду

Список позиций артикула группировать по `sklad` (`pogrebi` | `merezhi`) и по ряду. Запрос уже есть: [modules/poses/api/services/queries/getPosesByArtikul.ts](modules/poses/api/services/queries/getPosesByArtikul.ts), контейнер — [modules/arts/components/containers/poses-by-artikul-container/ArtPosesByArtikulContainer.tsx](modules/arts/components/containers/poses-by-artikul-container/ArtPosesByArtikulContainer.tsx).

Зачем: один артикул на двух складах не выглядит одной кучей коробок.

### 43. Заявки с карточки артикула

Блок открытых заявок на карточке артикула через уже существующий [modules/asks/api/services/queries/getAsksByArtikul.ts](modules/asks/api/services/queries/getAsksByArtikul.ts). Переход в `refiling/asks/[id]`.

Зачем: перед новой заявкой видно, что по этому товару заявка уже открыта.

### 44. Картинка sharik: скелет, ошибка, повтор

В списке только размер `prev`, в модалке `big`. Хелперы — [modules/arts/constants/art-image-url.ts](modules/arts/constants/art-image-url.ts), показ — [components/shared/sharik-image/SharikImage.tsx](components/shared/sharik-image/SharikImage.tsx) и [components/shared/art-image-modal/ArtImageModal.tsx](components/shared/art-image-modal/ArtImageModal.tsx). На ошибку загрузки — повтор, не пустой прямоугольник. JWT для картинки не нужен.

Зачем: битая картинка не выглядит как товар без фото.

### 45. Обновление карточки и живых данных Btrade

Потянуть вниз обновляет `["art", { artikul }]` и `["btradeArtInfo", { artikul }]`. У списка артикулов pull-to-refresh уже есть в [ArtsFetcher](modules/arts/components/fetchers/arts-fetcher/ArtsFetcher.tsx). На карточке его нет.

Зачем: после прихода паллеты карточка не ждёт `staleTime`.

### 46. Пустой поиск объясняет оба ключа

Текст пустой выдачи: артикул выглядит как `1234-5678` или 8 цифр; штрихкод этикетки ищется **тем же** `search` (шаг 13), не отдельным маршрутом. Сейчас пустой грид говорит только «Немає даних для відображення» в [modules/arts/components/lists/arts-grid/ArtsGridView.tsx](modules/arts/components/lists/arts-grid/ArtsGridView.tsx).

Зачем: человек понимает, что этикетка и название идут в одно поле, а пустой список значит «нет совпадений», а не «не тот экран».

---

## Склад

### 47. Поиск ряда и паллеты

Тот же [SearchPanel](modules/arts/components/shared/search-panel/SearchPanel.tsx) на списках рядов и паллет, по полю `title`. У зон поиск уже есть в [modules/zones/components/fetchers/zones-fetcher/ZonesFetcher.tsx](modules/zones/components/fetchers/zones-fetcher/ZonesFetcher.tsx). У рядов список идёт без строки поиска: [modules/rows/components/fetchers/rows-fetcher/RowsFetcher.tsx](modules/rows/components/fetchers/rows-fetcher/RowsFetcher.tsx).

Зачем: ряд и паллету находят так же, как артикул и зону.

### 48. Ряд как сетка паллет

На экране ряда паллеты — сетка с `isEmpty` и `isDef`, не только вертикальный список. Краткие поля паллеты описаны в [doc/backend/entities/stock.md](doc/backend/entities/stock.md). Дефицитная и пустая читаются цветом и текстом, не одной иконкой.

Зачем: обход ряда глазами быстрее списка одинаковых строк.

### 49. Действия паллеты с подтверждением и свежим кэшем

Очистка, перенос позиций и удаление пустых позиций подтверждают название паллеты и после успеха обновляют кэш ряда. Мутации уже есть: [modules/pallets/api/services/mutations/clearPallet.ts](modules/pallets/api/services/mutations/clearPallet.ts), [movePalletPoses.ts](modules/pallets/api/services/mutations/movePalletPoses.ts), [deletePalletEmptyPoses.ts](modules/pallets/api/services/mutations/deletePalletEmptyPoses.ts). Инвалидация переноса уже трогает poses, pallets и row в `useMovePalletPosesMutation` — проверить, что список паллет ряда на экране берёт тот же ключ.

Зачем: после переноса ряд, с которого ушли, не показывает старые позиции до перезахода.

### 50. Пустая позиция — действие, не только цвет

`quant === 0` и `boxes === 0` уже красят блок в [modules/poses/components/cards/pos-card/PosCardView.tsx](modules/poses/components/cards/pos-card/PosCardView.tsx). Добавить действие «убрать пустую» через существующее удаление [modules/poses/api/services/mutations/deletePos.ts](modules/poses/api/services/mutations/deletePos.ts), с именем артикула в подтверждении (шаг 85).

Зачем: красная цифра без действия оставляет мусор на паллете.

### 51. Создание позиции показывает товар

После ввода артикула форма уже запрашивает арт через `useOneArtQuery` в [modules/poses/components/forms/create-pos-form/CreatePosForm.tsx](modules/poses/components/forms/create-pos-form/CreatePosForm.tsx). Дорисовать фото (`prev`), строку зоны и `bar` из шага 24, пока человек вводит количество.

Зачем: ошибка в одной цифре артикула видна до сохранения позиции.

### 52. В форме позиции штрихкод резолвится через тот же `search`

Строка, которая не совпала с маской артикула, идёт в `GET arts?search=` (шаг 13–14): один результат подставляет `artikul` в форму, несколько — выбор из списка, ноль — empty. Общая нормализация — шаг 18. Схема остаётся в [modules/poses/components/forms/create-pos-form/schema.ts](modules/poses/components/forms/create-pos-form/schema.ts), но больше не отвергает этикетку как «не артикул» до попытки поиска. Кнопку камеры на форме в серии 13–24 не добавляем (шаг 23 — только каталог).

Зачем: на паллете ищут этикетку тем же контрактом, что каталог, а не вспоминают код Btrade.

### 53. Перенос позиций помнит последние паллеты

В [MovePalletPosesForm](modules/pallets/components/dialogs/move-pallet-poses-form/MovePalletPosesForm.tsx) над поиском — несколько последних целей. Если у паллеты появится свой штрихкод, его сканер подписывается «паллета» и не подставляет код в поиск артикулов (`Art.bar`). Пока своего кода у паллеты нет, сканер в этот диалог не добавлять.

Зачем: перенос между двумя соседними паллетами не начинается с полного поиска каждый раз, и код паллеты не открывает товар.

### 54. Сканер зоны отдельно от сканера артикула

Зона уже хранит числовой `bar`, сортируется по нему и показывает «Штрих-код» в [modules/zones/components/cards/zone-card/ZoneCardView.tsx](modules/zones/components/cards/zone-card/ZoneCardView.tsx). Сканер зоны открывает `warehouse/zones` по этому числу. Заголовок экрана и рамка говорят «зона»; сканер артикула (шаг 20–22) вставляет код в поиск каталога. Общий компонент камеры, разные подписи и разные действия после чтения.

Зачем: одинаковые на вид этикетки полки и товара не ведут на чужой экран.

### 55. Сегмент: переход к артикулам без простыни на карточке

Маршрут [app/(tabs)/warehouse/blocks/[id]/segments/[segId].tsx](<app/(tabs)/warehouse/blocks/[id]/segments/[segId].tsx>) тонкий и уже отдаёт данные в `SegmentFetcher`. Карточка зоны на сегменте показывает штрихкод зоны, сектор и сразу монтирует артикулы через `ArtsByZoneFetcher` в [ZoneBySegmentCardView](modules/blocks/components/cards/zone-by-segment-card/ZoneBySegmentCardView.tsx). Шаг: артикулы открывать переходом, а не длинным списком внутри каждой зоны сегмента; переход на зону без `as any` (шаг 12); подпись штрихкода на этой карточке явно «штрихкод зоны».

Зачем: сегмент с десятком зон не грузит десяток списков артикулов сразу и не путает два `bar`.

### 56. Артикулы, чья строка зоны никуда не попала

Экран для ADMIN: артикулы, у которых `Art.zone` не совпала ни с одним `Zone.title`. Это дыры связи, описанной в [doc/backend/domain-model.md](doc/backend/domain-model.md) как строка, а не внешний ключ.

Зачем: товар с опечаткой в зоне не пропадает из карты склада без следа.

### 57. Сектор объяснён на экране

Рядом с числом сектора короткая подпись, что это `blockOrder * 1000 + segOrder`, как в [doc/backend/domain-model.md](doc/backend/domain-model.md). Показывать на зоне, сегменте и в группировке pulls. Не заставлять открывать markdown.

Зачем: число `3002` само по себе не говорит, какой это блок и сегмент.

### 58. Переключатель склада pogrebi / merezhi

На списках позиций и заявок явный склад, значение `sklad` из [doc/backend/entities/stock.md](doc/backend/entities/stock.md). Выбор запоминается на устройстве. Смешанный список остаётся отдельным режимом «оба», а не молчаливым умолчанием.

Зачем: заявка на другой склад не теряется среди чужих позиций.

---

## Заявки, pulls, дефициты

### 59. Один список заявок с фильтрами

Статус, дата, артикул и склад на экране [app/(tabs)/refiling/asks.tsx](<app/(tabs)/refiling/asks.tsx>). Сейчас дата, артикул и общий список разъехались по сервисам `getAsksByDate`, `getAsksByArtikul`, `getAskById` в `modules/asks/api/services/queries`.

Зачем: «открытые за сегодня по этому артикулу» — один экран, не три входа.

### 60. Заявка принимает артикул и штрихкод

[CreateAskForm](modules/asks/components/forms/create-ask-form/CreateAskForm.tsx) уже подгружает арт по введённому артикулу. Подключить тот же поиск, что в шаге 52: маска артикула остаётся артикулом, остальное идёт в `GET arts?search=` (включая `Art.bar`). Кнопку камеры на форме в серии 13–24 не добавляем — скан этикетки для заявки позже, отдельно от каталога (шаг 23).

Зачем: заявку создают с этикетки в руках тем же контрактом поиска, что и позицию.

### 61. Pull: крупные количества

Кнопки плюс и минус на [modules/asks/components/forms/ask-pos-edit-form/AskPosEditFormView.tsx](modules/asks/components/forms/ask-pos-edit-form/AskPosEditFormView.tsx) крупнее зоны пальца в перчатке, haptic на шаг. Уход количества ниже нуля только отдельным явным режимом, не обычным минусом. Схема уже пускает отрицательные целые в [modules/asks/components/forms/ask-pos-edit-form/schema.ts](modules/asks/components/forms/ask-pos-edit-form/schema.ts) — обычный режим это закрывает.

Зачем: снятие с паллеты не требует прицела по маленькому полю.

### 62. Очередь pulls по маршруту обхода

Группы `positionsBySector` в ответе `GET asks/pulls` сортировать по сектору так, как ходят по складу, а не по алфавиту названия. Экран — [app/(tabs)/refiling/pulls.tsx](<app/(tabs)/refiling/pulls.tsx>), карточка — [modules/asks/components/cards/pulls-position-card/PullsPositionCardView.tsx](modules/asks/components/cards/pulls-position-card/PullsPositionCardView.tsx).

Зачем: список ведёт по рядам, а не заставляет возвращаться в начало склада.

### 63. Один badge статуса

Компонент [modules/asks/components/elements/ask-status-badge](modules/asks/components/elements/ask-status-badge) используется на списке заявок, на карточке заявки и на строке pull. Новые статусы добавляются в нём одном.

Зачем: «новая» и «в работе» не раскрашены по-разному на соседних экранах.

### 64. Последний снимок дефицитов на устройстве

`GET defs/latest` тяжёлый, таймаут 60 с в [getLatestDefs](modules/defs/api/services/queries/getLatestDefs.ts). Сохранять последний успешный снимок и показывать его с пометкой времени, пока новый запрос идёт или оборвался. Скелет уже есть: [modules/defs/components/containers/defs-container/DefsContainerSkeleton.tsx](modules/defs/components/containers/defs-container/DefsContainerSkeleton.tsx).

Зачем: обрыв на 60-й секунде не оставляет смену без списка дефицита, который только что смотрели.

### 65. Из дефицита — в артикул, заявку и паллету

Карточка дефицита ведёт на `arts/[artikul]`, на открытую заявку `existingAsk`, если она есть, и на паллету def-позиции. Связи перечислены в [doc/backend/domain-model.md](doc/backend/domain-model.md). Количество на карточке уже подписано для доступности в [modules/defs/components/cards/def-card/components/DefCardQuants.tsx](modules/defs/components/cards/def-card/components/DefCardQuants.tsx).

Зачем: дефицит — начало действия, а не тупик из цифр.

### 66. Легенда critical и limited

На экране [app/(tabs)/refiling/defs.tsx](<app/(tabs)/refiling/defs.tsx>) короткая легенда двух статусов теми же цветами, что бейдж карточки. Формулировки совпадают с шагом 41.

Зачем: цвет без легенды на первом выходе смены ничего не значит.

### 67. Ручное обновление и подпись снимка

Кнопка обновить на дефицитах и текст «снимок от …» из даты ответа, не из часов телефона. Рядом с кэшем шага 64: кэш показывается как прошлый снимок, кнопка запрашивает новый.

Зачем: видно, решение принимается по свежим данным или по утреннему снимку.

### 68. Pull, complete и reject обновляют связанные кэши

`useCompleteAskMutation` и `useRejectAskMutation` инвалидируют заявки и `["defs", "latest"]`. `usePullAskMutation` инвалидирует заявки и `["asks", "pulls"]`, но не дефициты и не позиции артикула. Добавить инвалидацию позиций артикула на все три мутации и инвалидацию дефицитов на pull. Файлы лежат в `modules/asks/api/hooks/mutations/`.

Зачем: после снятия коробки карточка артикула, дефицит и очередь pulls не показывают старое количество.

---

## Внешний вид

### 69. Один набор цветовых токенов

Свести цвета к [constants/theme](constants/theme) (`SemanticColors`) и классам NativeWind. Устаревшие версии в гайде закрывает шаг 11. Новые экраны, включая сканер, не вводят третий источник цвета.

Зачем: тёмная тема и подсветка ошибки правятся в одном месте.

### 70. Тёмная тема на складе, в модалке и в tab bar

Пройти карточки ряда, паллеты и зоны, [ArtImageModal](components/shared/art-image-modal/ArtImageModal.tsx) и фон tab bar. Tab bar уже берёт `SemanticColors.card.bg` в [app/(tabs)/_layout.tsx](<app/(tabs)/_layout.tsx>), модалка и стекло карточек — отдельно. Тема переключается в [providers/theme-provider.tsx](providers/theme-provider.tsx).

Зачем: ночная смена не получает белую простыню поверх тёмного приложения.

### 71. Подписи интерфейса на украинском

Пользовательские строки — украинские, как табы «Головна», «Артикули», «Склад», «Поповнення». Английский заголовок «Arts Utils» уходит вместе с шагом 28. Новые тексты сканера, пустых состояний и ошибок сразу на украинском.

Зачем: смена не читает смесь языков на соседних экранах.

### 72. Иконка таба берёт цвет из props

В [app/(tabs)/_layout.tsx](<app/(tabs)/_layout.tsx>) у иконок захардкожен `SemanticColors.iconColors.*`, аргумент `color` от таб-бара не используется. Активная и неактивная иконка начинают отличаться. `tabBarActiveTintColor` уже задан и сейчас влияет только на подпись.

Зачем: неактивный таб выглядит неактивным.

### 73. Крупнее зоны нажатия нижних табов

Подписи 12 px и высота по умолчанию малы для работы в перчатках. Увеличить зону нажатия у `HapticTab`, не пряча подписи. Сканер и кнопки количества из шага 61 проверять той же меркой.

Зачем: промах по табу в перчатках открывает не тот раздел.

### 74. Hero и стекло — на главной и в пустых состояниях

`useHeroGradient` и `GlassCard` оставить на главной и на пустых экранах. В длинных списках артикулов, позиций и pulls — плоская карточка без размытия на каждую строку. Стекло на каждой зоне сегмента уже есть в `ZoneBySegmentCardView` и вместе с вложенным списком артикулов тяжелее, чем нужно (шаг 55).

Зачем: список на сотни строк не платит за размытие каждой карточки.

### 75. Общие отступы и состояние нажатия списков

Один вертикальный ритм, pressed-state и разделитель для грида артикулов, списков зон, рядов, паллет и позиций. Списки уже на `ThemedFlatList`, карточки расходятся по отступам.

Зачем: переход между табами не меняет «плотность» интерфейса.

### 76. Один диалог удаления

Общий диалог: название сущности, последствия, подтверждение. Образец — [modules/zones/components/dialogs/delete-zone-dialog/DeleteZoneDialog.tsx](modules/zones/components/dialogs/delete-zone-dialog/DeleteZoneDialog.tsx). Подключить ряд, паллету, позицию и заявку вместо отдельных текстов «удалить?».

Зачем: разрушающее действие выглядит одинаково и всегда называет, что именно исчезнет.

### 77. Формат чисел

`quant`, `boxes`, цена и остаток Btrade с разделителем разрядов и без лишних дробей. Одна функция на карточки позиции, дефицита, артикула и заявки. Сырой `number` в тексте не оставлять.

Зачем: `12000` и `12 000` не читаются по-разному на соседних карточках.

### 78. Иконка Android из разных слоёв

В [app.json](app.json) `foregroundImage`, `backgroundImage` и `monochromeImage` указывают на один файл `./assets/images/logo-btw.png`. Развести знак и фон, проверить маску adaptive icon и тёмный splash (он уже отдельный: белый и чёрный).

Зачем: иконка на рабочем столе не обрезает логотип маской.

---

## Формы

### 79. Количества через `NumericDraftField`

Все поля количества, коробок и лимита ведут через [components/shared/numeric-draft-field/NumericDraftField.tsx](components/shared/numeric-draft-field/NumericDraftField.tsx). Сейчас формы заявок, позиций, зон и рядов набирают число по-своему и показывают `ActivityIndicator` копией.

Зачем: черновик «пусто, пока не ушёл фокус» не реализован заново в каждой форме.

### 80. Одна схема артикула

Одна Zod-схема `artikul` для заявки и позиции. Сейчас одни и те же две маски скопированы в [create-ask-form/schema.ts](modules/asks/components/forms/create-ask-form/schema.ts) и [create-pos-form/schema.ts](modules/poses/components/forms/create-pos-form/schema.ts). Нормализация кода из шага 18 схемой артикула не подменяется.

Зачем: смена маски артикула правится один раз и не расходится с поиском по этикетке.

### 81. Тексты ошибок полей на украинском

Сообщения Zod в формах — украинские фразы про поле, не английский текст по умолчанию и не сырой путь поля. Касается артикула, количеств, названия зоны и ряда.

Зачем: ошибка под полем понятна без знания библиотеки форм.

### 82. Клавиатура под тип поля

Количества — цифровая клавиатура, поиск — `returnKeyType="search"` и отправка в тот же `search` каталога (шаг 17), скролл списка закрывает клавиатуру. Проверить поиск артикулов, зон и перенос позиций.

Зачем: штрихкод и количество набираются без переключения раскладки.

### 83. Запрет повторной отправки

Пока мутация в полёте, кнопка сохранения не шлёт второй запрос. Индикатор уже стоит точечно, например в [UpdateArtLimitForm](modules/arts/components/forms/update-art-limit-form/UpdateArtLimitForm.tsx) и формах зон. Провести через все мутации create/update/delete/pull.

Зачем: двойное нажатие не создаёт две заявки и не снимает товар дважды.

### 84. Черновик заявки и позиции переживает уход с формы

Если с формы ушли на другой экран (в т.ч. на сканер каталога шага 20 или будущую камеру у формы) и вернулись, введённые количество, склад и комментарий на месте. Хранить черновик в AsyncStorage на время жизни формы, удалять после успешного submit. В черновике нет токена.

Зачем: уход со формы не стирает уже набранную заявку.

### 85. Деструктивное действие называет сущность

Текст подтверждения содержит имя: артикул позиции, title паллеты, title ряда, номер заявки. Удаление ряда остаётся на роли не ниже PRIME, как в [doc/backend/entities/stock.md](doc/backend/entities/stock.md). Диалог — общий из шага 76.

Зачем: подтверждение без имени слишком легко нажать на соседней строке.

### 86. Оптимистичные правки с откатом

Лимит артикула, количество позиции и статус заявки обновляют кэш сразу и откатываются, если сервер ответил ошибкой. Ключи брать из фабрик шага 7, чтобы откат попал и в список, и в карточку.

Зачем: на нестабильной сети смена видит свой ввод сразу и видит возврат, если сервер его не принял.

---

## Скорость

### 87. Грид артикулов как сетка, не как столбец

[ArtsGridView](modules/arts/components/lists/arts-grid/ArtsGridView.tsx) уже рендерит `ThemedFlatList`, но `renderItem` создаёт обёртку на каждый кадр, и это одна колонка. Шаг: стабильный `renderItem`, `numColumns` на ширине планшета, разумные `windowSize` и `initialNumToRender`.

Зачем: каталог на тысячи артикулов не монтирует всё, что выше экрана, и использует ширину планшета.

### 88. Превью картинок одного размера из кэша

`expo-image` в гриде: фиксированные ширина и высота, кэш, только URL `prev` из [art-image-url.ts](modules/arts/constants/art-image-url.ts). Размер `big` остаётся в модалке шага 44.

Зачем: прокрутка каталога не тянет большие JPEG.

### 89. Мемо карточек pulls и дефицитов

Обернуть карточки позиций pull и дефицита в `memo`, чтобы смена одной строки не перерисовывала сектор. Карточки: [PullsPositionCard](modules/asks/components/cards/pulls-position-card/PullsPositionCardView.tsx) и карточка дефицита рядом с [DefCardQuants](modules/defs/components/cards/def-card/components/DefCardQuants.tsx).

Зачем: отметка одной позиции не дёргает весь обход.

### 90. В строку списка — урезанный артикул

Элемент грида получает `artikul`, имена, `zone`, `bar`, URL превью. Полный `ArtDto` с `btradeStock` и `__v` в пропсы карточки не тащить, если грид их не рисует. Тип списка может остаться широким на границе запроса, узким — на границе карточки.

Зачем: лишние поля в пропсах ломают `memo` из шага 89 на каждом обновлении снимка остатка.

### 91. Prefetch карточки на нажатии

`onPressIn` по строке грида префетчит `["art", { artikul }]`. Хук запроса уже есть: [useOneArtQuery](modules/arts/api/hooks/queries/useOneArtQuery.tsx). Не префетчить весь видимый список.

Зачем: карточка открывается из кэша, а не с пустым скелетом после каждого тапа.

### 92. Виртуализация дефицитов и pulls по секторам

Длинные секции `positionsBySector` и список дефицитов рендерить виртуализированным списком секций, а не одним свитком всех карточек. Контейнер pulls — [modules/asks/components/containers/pulls-container](modules/asks/components/containers/pulls-container).

Зачем: утренний дефицит на весь склад открывается без многосекундной паузы на мосту.

### 93. Токены темы один раз на переключение

`SemanticColors` для текущего режима считать при смене темы в [providers/theme-provider.tsx](providers/theme-provider.tsx), не собирать объекты цветов внутри каждого рендера карточки. Tab bar в [app/(tabs)/_layout.tsx](<app/(tabs)/_layout.tsx>) подписан на `resolvedTheme` и не должен пересчитывать стили чаще смены темы.

Зачем: прокрутка длинного списка не тратит кадр на одни и те же цвета.

---

## Качество, доступ и выпуск

### 94. Тесты на штрихкод и схему артикула

Поднять / расширить Vitest и покрыть: схему артикула из шага 80, нормализацию из шага 18, то что ручной ввод и результат скана пишут в один `search` (шаг 17 / 22). Компонент сканера в этот набор не входит: ему нужен нативный модуль.

Зачем: мусор в коде с камеры и расхождение «скан vs поле» ловятся до сборки, а не на паллете.

### 95. Подписи для доступности

У кнопки сканера, вспышки, кнопок шапки и полей количества есть `accessibilityLabel` на украинском. Образец уже на количествах дефицита в [DefCardQuants](modules/defs/components/cards/def-card/components/DefCardQuants.tsx). Иконка без текста не остаётся немой кнопкой.

Зачем: озвучка и автотесты находят сканер и удаление без привязки к координатам.

### 96. Баннер «нет сети» и повтор

Определять отсутствие сети и показывать полосу с повтором активного запроса. Очередь мутаций офлайн в эту карту не входит: без сети сохранение честно говорит, что не ушло, и предлагает повторить. Рядом с политикой retry из шага 8.

Зачем: складской Wi-Fi пропадает в глубине ряда, и это видно сразу, а не как вечный скелет.

### 97. Адрес сервера из конфига сборки

Вынести `SERVER_URL` из [constants/server.ts](constants/server.ts) в extra/env сборки. Сейчас прод `https://btw-wh-s.up.railway.app/api/` зашит в файл, localhost закомментирован рядом. Клиент из шага 1 читает адрес отсюда.

Зачем: смена хоста и локальная отладка не требуют правки исходника и риска закоммитить чужой URL.

### 98. Токен только в SecureStore

`auth_token` остаётся в SecureStore, как описано в [doc/backend/overview.md](doc/backend/overview.md). Недавние сканы (шаг 26) и черновики форм (шаг 84) пишут в AsyncStorage только пользовательские поля. Логи шага 10 токен не содержат.

Зачем: резервная копия устройства и логи не уносят сессию.

### 99. Чеклист выпуска, когда появится камера

Камера из шага 19 — новое разрешение, значит новый бинарник EAS, не OTA. Сейчас version `2.2.10`, Android `versionCode` 230 в [app.json](app.json), профили сборки в [eas.json](eas.json), скрипты `ba` и `bap` в [package.json](package.json). Чеклист: поднять version и versionCode, проверить тексты разрешений, пройти скан на устройстве Android, убедиться, что код из камеры попадает в поле поиска каталога и даёт тот же список, что ручной ввод того же кода.

Зачем: разрешение камеры не появляется у уже установленной сборки само.

### 100. Документация единого поиска и сканера

После контракта шага 13 обновить [doc/backend/api/arts.md](doc/backend/api/arts.md), [doc/backend/entities/art.md](doc/backend/entities/art.md), [doc/backend/client-map.md](doc/backend/client-map.md) и короткую страницу в [doc/DEVELOPMENT_GUIDE.md](doc/DEVELOPMENT_GUIDE.md): `GET arts?search=` ищет название, артикул и `Art.bar`; камера только вставляет код в поле поиска; отдельного `arts/bar` нет. В тексте явно отделить `Art.bar` от `Zone.bar`.

Зачем: следующий, кто возьмёт шаги 14–24, не восстанавливает устаревший bar-route по этому списку.
