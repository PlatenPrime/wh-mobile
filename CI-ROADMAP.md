# CI-ROADMAP

Дорожная карта ворот качества для мобильного склада BTW (`btw-mobile`, version `2.2.10`) до работ из [IMPROVEMENTS.md](IMPROVEMENTS.md). Это список работ, а не описание уже сделанного. Код приложения, зависимости и GitHub Actions этим файлом не меняются.

Шаги написаны по текущему дереву: Expo 58, React Native 0.88, TypeScript `strict`, npm и [package-lock.json](package-lock.json). Домен склада этим файлом не меняется. Канон домена остаётся в [doc/backend/domain-model.md](doc/backend/domain-model.md).

Как читать шаг: номер, что сделать, зачем складу, куда смотреть, когда шаг сделан. Порядок линейный: конвейер сначала пустой, но зелёный, затем тесты на логику, которая уже есть, затем вынос расчётов из экранов. Шаги 1–100 из IMPROVEMENTS берутся только после чеклиста шага 12.

## Что есть сейчас

Скрипт `lint` в [package.json](package.json) вызывает `expo lint`. Конфиг — [eslint.config.js](eslint.config.js) (`eslint` 9 и `eslint-config-expo`). Скриптов `typecheck`, `test`, `format` и `format:check` нет. Тестовых файлов нет.

`prettier-plugin-tailwindcss` стоит в `devDependencies`. Самого пакета `prettier` в прямых зависимостях нет, `.prettierrc` нет. Каталога `.github/` нет: ни Actions, ни Dependabot.

Чистая логика уже лежит отдельно от экранов:

- [utils/artikul-input.ts](utils/artikul-input.ts) — фильтр цифр, маска `ЦЦЦЦ-ЦЦЦЦ`, полнота из 8 цифр
- [utils/quant-input.ts](utils/quant-input.ts) — минус, ведущие нули, только цифры
- [utils/color-utils.ts](utils/color-utils.ts) — `hexToRgba`, `isValidHex`, `normalizeHex`
- [modules/asks/utils/format-date.ts](modules/asks/utils/format-date.ts) — `dd.MM.yyyy`, дата для API, `addDays` / `subDays`
- [modules/auth/utils/token.ts](modules/auth/utils/token.ts) — разбор JWT, срок, текст «N хвилин». SecureStore здесь нет, он в [modules/auth/utils/storage.ts](modules/auth/utils/storage.ts)

Расчёты, которые ещё сидят в UI и продублированы:

- `getDeficitStatus` в [modules/defs/components/lists/defs-grid/DefsGridView.tsx](modules/defs/components/lists/defs-grid/DefsGridView.tsx) и второй раз в [modules/defs/components/elements/defs-stats/DefsStats.tsx](modules/defs/components/elements/defs-stats/DefsStats.tsx): `sharikQuant` против `quant` и `defLimit`
- `Math.max` количеств pull в [modules/asks/components/forms/ask-pos-edit-form/AskPosEditForm.tsx](modules/asks/components/forms/ask-pos-edit-form/AskPosEditForm.tsx)

Маска артикула `^\d{8}$` и `^\d{4}-\d{4}$` скопирована в [modules/asks/components/forms/create-ask-form/schema.ts](modules/asks/components/forms/create-ask-form/schema.ts) и [modules/poses/components/forms/create-pos-form/schema.ts](modules/poses/components/forms/create-pos-form/schema.ts). Общая схема — шаг 80 IMPROVEMENTS, здесь только тест на то, что есть.

Зачем ворота раньше карты улучшений: шаги 5, 8, 17, 18, 41, 77 и 80 — чистые функции. Без прогона их легко развести между заявкой и позицией и увидеть это уже на паллете. Шаг 94 IMPROVEMENTS говорит «поднять Vitest» в конце карты. Раннер поднимается здесь, а тесты штрихкода пишутся вместе с самими функциями, не заранее.

## Граница этого файла

Файл не реализует шаги 1–100. Он не описывает e2e, Detox, Maestro, тесты сканера и сборку EAS в CI. Сканеру нужен нативный модуль — это уже сказано в шаге 94 IMPROVEMENTS.

## Правило на дальнейший код

Расчёт, нормализация, разбор, классификация и Zod-схема живут в чистом `.ts`: без React, без `react-native`, без `fetch`, без SecureStore и без AsyncStorage.

Рядом лежит `имя.test.ts` на ту же функцию. Экран только вызывает функцию.

Куда класть новое:

- общее для нескольких модулей — `utils/<имя>.ts`
- домен одного модуля — `modules/<module>/logic/<имя>.ts`

Куда не класть: экраны `app/`, компоненты, хуки запросов, провайдеры. Клей формы, который только вызывает `setValue` (например [handleRemovedQuantChangeUtil.ts](modules/asks/components/forms/ask-pos-edit-form/utils/handleRemovedQuantChangeUtil.ts)), чистым расчётом не считается и соседний тест не обязан иметь.

Прогон одного изменения:

```mermaid
flowchart LR
  pr["Pull request"] --> ci["GitHub Actions"]
  ci --> tsc["tsc --noEmit"]
  ci --> lint["expo lint"]
  ci --> fmt["prettier --check"]
  ci --> test["vitest"]
  test --> pure["utils and logic"]
  dependabot["Dependabot"] --> pr
```

---

## Контракт

### 1. Зафиксировать, что считается логикой

Принять правило выше как обязательное для любого следующего изменения, включая IMPROVEMENTS. Новый расчёт не считается готовым, пока в том же изменении нет файла функции и соседнего `*.test.ts`.

Слоты под функции, которых ещё нет. Файлы не создавать, пока не взят соответствующий шаг IMPROVEMENTS. Когда шаг берётся, функция и тест появляются сразу, на раннере из шагов 5 и 9:

| Шаг IMPROVEMENTS | Функция                                                                                           | Куда                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 18               | нормализация `bar`: trim, пробелы и переносы, артикул `1234-5678` не уезжает в поиск по штрихкоду | `modules/arts/logic/normalize-bar.ts`                                                   |
| 17               | классификатор строки: артикул, штрихкод или обычный поиск                                         | `modules/arts/logic/classify-search-input.ts`                                           |
| 5                | разбор конверта ответа до доменного типа                                                          | `modules/api/logic/unwrap-response.ts` (каталог уточнить рядом с общим клиентом шага 1) |
| 8                | повтор только для сети и 5xx, не для 4xx                                                          | `modules/api/logic/should-retry.ts`                                                     |
| 41               | один порог `critical` / `limited` для лимита и дефицита                                           | расширить `modules/defs/logic/get-deficit-status.ts` из шага 7 этой карты               |
| 77               | формат чисел на экране                                                                            | `utils/format-number.ts`                                                                |
| 80               | одна схема артикула вместо двух копий маски                                                       | `modules/arts/logic/artikul-schema.ts`, схемы заявки и позиции импортируют её           |

Шаг 94 IMPROVEMENTS закрывается тестами строк 18, 17 и 80, когда эти функции написаны. Отдельным заходом «потом покроем штрихкод» он не делается.

Зачем: смена не ловит путаницу артикула `12345678` и этикетки на паллете, если развилка живёт в одном файле и падает в CI.

Сделано, когда: это правило можно показать новым файлом в репозитории (этот документ) и следующий шаг карты на него ссылается, не переписывая его.

---

## Инструменты

### 2. Зафиксировать Node, пакеты и скрипты

Поставить Node 22 одинаково локально и в Actions.

- Файл `.nvmrc` с содержимым `22`
- В [package.json](package.json) поле `"engines": { "node": ">=22" }`

Установка в CI и у того, кто проверяет чужой PR, — только `npm ci` по [package-lock.json](package-lock.json). `npm install` в конвейере не вызывать: он может тихо обновить дерево.

Прямые `devDependencies`, которых сейчас нет:

- `prettier` (плагин Tailwind уже есть, сам Prettier — транзитивный)
- `eslint-config-prettier`
- `vitest`

Скрипты рядом с уже существующим `lint`:

```json
{
  "typecheck": "tsc --noEmit",
  "format": "prettier --write .",
  "format:check": "prettier --check .",
  "test": "vitest run",
  "test:watch": "vitest"
}
```

`lint` остаётся `expo lint`.

Зачем: на складе и в Actions считается одно и то же дерево. Иначе «у меня локально зелёное» не совпадает с PR.

Сделано, когда: `npm ci` на Node 22 ставит дерево, четыре команды `typecheck`, `lint`, `format:check` и `test` существуют. На этом шаге `format:check` и `test` ещё могут быть красными: формат закроет шаг 3, тесты — шаг 6. `typecheck` и `lint` к этому моменту должны быть зелёными на текущем коде или список уже существующих ошибок записан отдельным пунктом и не смешивается с новыми.

---

## Форматирование

### 3. Prettier и один коммит формата

Добавить `.prettierrc`:

```json
{
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

Остальное оставить на умолчаниях Prettier 3, чтобы не изобретать стиль. Плагин Tailwind уже подключён в проекте и должен идти последним в массиве `plugins` — сейчас он один.

Добавить `.prettierignore`:

```gitignore
node_modules
.expo
dist
web-build
ios
android
package-lock.json
*.tsbuildinfo
```

В [eslint.config.js](eslint.config.js) подключить `eslint-config-prettier` последним блоком, после `eslint-config-expo`. Стиль (кавычки, переносы, порядок классов) принадлежит Prettier. ESLint остаётся на ошибках кода: неиспользуемые переменные, хуки, импорты. Текущие ignores (`dist/*`, `**/*.web.tsx`) и исключение `import/export` для `components/ui/index.tsx` не трогать.

Первый прогон `npm run format` — отдельный коммит, в нём только переносы и кавычки, без правок поведения. Дальше в CI работает только `format:check`. Повторно весь репозиторий не форматируют внутри функционального PR.

Зачем: спор о кавычках не прячет настоящий diff лимита или штрихкода. Хвост классов NativeWind приводит к одному виду плагин, который уже лежит в зависимостях.

Сделано, когда: `npm run format:check` зелёный локально, а `npm run lint` по-прежнему зелёный и не дублирует правила Prettier.

---

## Линт и типы

### 4. Оставить ESLint и добавить `tsc --noEmit`

Линтер не заменять. Команда CI — `npm run lint`, то есть текущий `expo lint` и [eslint.config.js](eslint.config.js).

Рядом — `npm run typecheck` (`tsc --noEmit`) по [tsconfig.json](tsconfig.json). `strict` уже включён. Алиас `@/*` уже описан в `paths`.

`as any` у `router.push` из шага 12 IMPROVEMENTS этот шаг не вычищает. Он только делает так, что следующая такая правка краснеет в CI, если тип маршрута её не принимает. Вычищение строк — по-прежнему шаг 12.

Зачем: опечатка в пути `/arts/bar/[bar]` и сломанный тип `ArtDto` видны до сборки EAS, а не после установки на терминал смены.

Сделано, когда: обе команды зелёные на чистом дереве после шага 3. Если `tsc` уже красный на текущем коде, ошибки закрываются здесь отдельным коммитом типов, без изменения поведения склада, либо список откладывается явно — в основную ветку конвейер с красным `typecheck` не включается.

---

## Тесты

### 5. Vitest только для чистого TypeScript

Поднять Vitest в среде `node`. `jest-expo`, Testing Library и рендер React Native в эту карту не входят: они проверяют вёрстку и нативные модули, а не расчёт.

`vitest.config.mts` в корне:

- `environment: "node"`
- `include: ["**/*.test.ts"]` — файлы `*.test.tsx` этот раннер не подхватывает, чтобы экран случайно не попал в прогон
- алиас `@` на корень репозитория, тот же, что `"@/*": ["./*"]` в [tsconfig.json](tsconfig.json)

Соглашение об именах: `get-deficit-status.ts` и `get-deficit-status.test.ts` в одной папке. Тест импортирует функцию и проверяет входы и выходы. Сеть, таймеры склада и SecureStore в тесте не поднимаются. Для срока JWT время передаётся аргументом или подменяется через `vi.useFakeTimers`, токен в тест — фикстура из трёх частей, не боевой ключ.

Зачем: прогон логики занимает секунды и не требует эмулятора. Камера и карточка артикула остаются на устройстве, по чеклисту выпуска из шага 99 IMPROVEMENTS.

Сделано, когда: `npm test` завершается нулём на пустом наборе или на первом файле из шага 6, и импорт `@/utils/artikul-input` из теста резолвится.

### 6. Покрыть логику, которая уже вынесена

Тесты рядом с файлами, без переноса. Поведение не менять: тест фиксирует то, что функция делает сейчас. Если текущее поведение выглядит ошибкой, его не «чинят заодно» — расхождение записывается, правка идёт отдельным шагом.

[utils/artikul-input.ts](utils/artikul-input.ts):

- `filterArtikulInput` оставляет только цифры и режет до 8
- `formatArtikulInput` из `12345678` делает `1234-5678`, короче 5 цифр дефис не ставит
- `isCompleteArtikul` истинен только на 8 цифрах, с дефисом и без

[utils/quant-input.ts](utils/quant-input.ts):

- `filterQuantInput` пускает цифры и один минус в начале, минус в середине выкидывает
- пустая строка и одиночный `-` на blur через `normalizeQuantInput` становятся пустой строкой
- ведущие нули снимаются на blur, не на каждый символ
- `filterDigitsInput` / `normalizeDigitsInput` не принимают минус

[utils/color-utils.ts](utils/color-utils.ts):

- `normalizeHex` добавляет `#`, повторно его не двоит
- `isValidHex` принимает 6 hex-символов с `#` и без, отвергает короткое и мусор
- `hexToRgba` собирает `rgba(r, g, b, opacity)` из `#a855f7`

[modules/asks/utils/format-date.ts](modules/asks/utils/format-date.ts):

- `formatDate` даёт `dd.MM.yyyy`, месяц с 1, не с 0
- `formatDateTime` добавляет `HH:mm`
- `formatDateForAPI` даёт `yyyy-MM-dd`
- `addDays` и `subDays` не мутируют исходный `Date`
- невалидная строка даты зафиксирована как есть (что функция возвращает сейчас), без нового контракта «бросить ошибку»

[modules/auth/utils/token.ts](modules/auth/utils/token.ts):

- `decodeToken` на битой строке возвращает `null`, не бросает
- `isTokenExpired` / `getTokenExpiry` читают `exp` в секундах
- `getTimeUntilExpiry` на нуле и отрицательном остатке возвращает `Закінчився`, дальше ветки «день / днів», «година / годин», «хвилина / хвилин», `Менше хвилини`
- в фикстуре нет боевого JWT и нет заголовка Authorization

Схемы, пока они ещё две:

- [modules/asks/components/forms/create-ask-form/schema.ts](modules/asks/components/forms/create-ask-form/schema.ts) — `create-ask-form/schema.test.ts`
- [modules/poses/components/forms/create-pos-form/schema.ts](modules/poses/components/forms/create-pos-form/schema.ts) — `create-pos-form/schema.test.ts`

Оба `safeParse`: `12345678` и `1234-5678` проходят, пустая строка и `1234` не проходят. Штрихкод этикетки эти маски не описывают и не должны случайно становиться валидным артикулом. Это защита текущего контракта до шага 80, не реализация шага 18.

Не входят в эту волну: [utils/theme-styles.ts](utils/theme-styles.ts) (импорт `react-native`), [lib/utils.ts](lib/utils.ts) (`cn` — склейка классов, не складской расчёт), хуки и сервисы `fetch`.

Зачем: артикул, количество и срок сессии уже считаются в коде смены. Регресс здесь дешевле поймать до общего HTTP-клиента из шага 1 IMPROVEMENTS.

Сделано, когда: `npm test` зелёный, каждый файл из списка выше имеет соседний `*.test.ts`, и тесты падают при намеренно сломанной маске артикула.

### 7. Вынести расчёты из компонентов и покрыть их

Две копии `getDeficitStatus` слить в одну функцию.

Куда: `modules/defs/logic/get-deficit-status.ts` и `get-deficit-status.test.ts`.

Контракт взять из текущего кода, не из будущего шага 41:

- если у элемента уже есть `status`, вернуть его
- иначе `sharikQuant <= quant` → `critical`
- иначе `sharikQuant <= defLimit` → `limited`
- иначе тоже `limited` (так написано сейчас в обеих копиях)

Границы в тесте: равенство `sharikQuant` и `quant`, равенство `defLimit`, значение строго между, явный `status` важнее порога.

[DefsGridView.tsx](modules/defs/components/lists/defs-grid/DefsGridView.tsx) и [DefsStats.tsx](modules/defs/components/elements/defs-stats/DefsStats.tsx) импортируют функцию и свою копию удаляют. Подсчёт `criticalFromStatus` остаётся в `DefsStats`, но статус элемента спрашивает у общей функции.

Количества pull вынести из [AskPosEditForm.tsx](modules/asks/components/forms/ask-pos-edit-form/AskPosEditForm.tsx).

Куда: `modules/asks/logic/pull-quantities.ts` и `pull-quantities.test.ts`.

Функция принимает уже разобранные числа `removedQuant` и `removedBoxes` и возвращает `{ pullQuant, pullBoxes, shouldCreatePull }`, где оба количества прогнаны через `Math.max(..., 0)`, а pull создаётся, если хотя бы одно больше нуля. Отрицательный ввод не создаёт отрицательное снятие. Форма по-прежнему сама решает, бросать ли ошибку «не можна зняти більше» до вызова функции: этот порог в расчёт pull не переносить, чтобы не смешать валидацию формы и фиксацию события.

Клей `setValue` не выносить и не тестировать.

Зачем: карточка дефицита и счётчик наверху перестанут расходиться после правки одного сравнения. Pull не уйдёт в минус из-за черновика в поле.

Сделано, когда: поиск `getDeficitStatus` находит одно объявление, `Math.max(removedQuantNum` в форме исчез, оба новых файла покрыты тестом, экраны только вызывают функции.

### 8. Проверять, что соседний тест не забыли

Короткий скрипт, например `scripts/check-logic-tests.mjs`, без зависимостей. Его вызывает `npm test` после Vitest или отдельный шаг CI сразу после `test`. Ненулевой код, если пары нет.

Обязаны иметь соседний `*.test.ts`:

- каждый `utils/**/*.ts`, кроме списка исключений
- каждый `modules/**/logic/**/*.ts`
- явный список файлов, которые лежат вне этих двух масок, но уже покрыты шагом 6: [modules/asks/utils/format-date.ts](modules/asks/utils/format-date.ts), [modules/auth/utils/token.ts](modules/auth/utils/token.ts), обе `schema.ts` из шага 6

Исключение сейчас одно: [utils/theme-styles.ts](utils/theme-styles.ts), потому что файл импортирует `react-native`. Новое исключение добавляется строкой в скрипт с причиной в комментарии, не молчаливым пропуском каталога.

Скрипт не читает тело файла и не угадывает «это расчёт». Он смотрит на путь. Поэтому новый расчёт кладётся в `utils/` или `modules/<module>/logic/`, а не в `components/`.

Зачем: правило шага 1 переживает следующий PR, даже если автор смотрел только экран.

Сделано, когда: удаление `artikul-input.test.ts` делает CI красным с именем файла в сообщении, а `theme-styles.ts` без теста прогон не роняет.

---

## Конвейер

### 9. GitHub Actions на каждый PR

Файл `.github/workflows/ci.yml`.

Запуск: `pull_request` и `push` в основную ветку. Сейчас ориентир — `main`. Если у репозитория другая основная ветка, в `branches` пишется она, а не обе.

Один job с именем `quality`, чтобы шаг 11 ссылался на стабильное имя проверки. `concurrency` с группой по ветке и `cancel-in-progress: true`, чтобы устаревший пуш не держал очередь.

Шаги, по порядку:

1. `actions/checkout`
2. `actions/setup-node` с `node-version-file: .nvmrc` и `cache: npm`
3. `npm ci`
4. `npm run typecheck`
5. `npm run lint`
6. `npm run format:check`
7. `npm test` (вместе со скриптом шага 8)

Секретов нет. `SERVER_URL`, токены EAS и ключи магазинов в этот workflow не попадают. Сборку `eas build` сюда не ставить: она не выполняет расчёты, требует ключи и расходует квоту. Detox и Maestro тоже не ставить.

Зачем: PR со сломанной маской артикула или с неформатированным файлом не доходит до ревью как «мелочь».

Сделано, когда: на пробном PR все семь шагов зелёные, а коммит с лишним пробелом или сломанным тестом красный на том шаге, который за это отвечает.

### 10. Dependabot для npm и Actions

Файл `.github/dependabot.yml`.

Две экосистемы в каталоге `/`:

- `npm`, интервал `weekly`
- `github-actions`, интервал `weekly`

`open-pull-requests-limit` небольшой (ориентир — 5), чтобы очередь не забила ревью склада.

Группировать patch и minor в одну группу npm, кроме пакетов, которые тащат нативную связку SDK. `expo`, `react-native` и `react` в эту группу не входят: мажор и даже minor SDK 58 связаны с версиями в [package.json](package.json) (`expo ~58`, `react-native` 0.88, `react` 19.3) и с профилями [eas.json](eas.json). Для них Dependabot открывает отдельные PR, их смотрят руками и не смешивают с обновлением `zod` или `prettier`.

Автомерж не включать. Каждый PR Dependabot проходит тот же job `quality`.

Зачем: дыра в зависимостях и устаревший `actions/checkout` не копятся до выпуска с камерой. Обновление Expo не приезжает в одном коммите с форматированием.

Сделано, когда: файл лежит в репозитории, в разделе Insights / Dependency graph видны оба обновления, и первый PR Dependabot либо зелёный в `quality`, либо красный по конкретной команде, а не из-за отсутствия lockfile.

### 11. Защита основной ветки вручную

В файлах репозитория branch protection не включается. Это настройка GitHub у ветки по умолчанию.

Чеклист в интерфейсе репозитория:

- запрет прямого push в основную ветку
- required status check с именем job `quality` из шага 9
- проверка должна быть свежей относительно последнего коммита (`require branches to be up to date` — по желанию команды, но имя проверки обязательно)
- администраторы не обходят проверку, если ветка общая

Пока это не включено, зелёный Actions остаётся отчётом, а не воротами: в основную ветку можно слить красное.

Зачем: карта IMPROVEMENTS пойдёт несколькими PR. Без обязательной проверки шаг «функция без теста» попадает в ту же ветку, из которой собирают EAS.

Сделано, когда: PR без зелёного `quality` нельзя слить, и это проверено одной пробной красной сборкой.

---

## Когда можно брать IMPROVEMENTS

### 12. Чеклист готовности

Все пункты ниже истинны одновременно:

- локально и в Actions зелёные `typecheck`, `lint`, `format:check`, `test`
- первая волна шага 6 лежит в репозитории
- статус дефицита объявлен один раз, количества pull считаются в `modules/asks/logic/pull-quantities.ts`
- скрипт шага 8 падает без соседнего теста
- Dependabot открыт на `npm` и `github-actions`
- у основной ветки required check `quality`

После этого шаги IMPROVEMENTS берутся как и раньше, с одним добавлением. Если шаг добавляет расчёт, нормализацию, разбор, классификацию или схему, в том же PR появляются файл в `utils/` или `modules/<module>/logic/` и соседний тест. UI-шаги без новой логики (отступы, иконка, текст кнопки) тест на функцию не выдумывают.

Шаг 94 IMPROVEMENTS не стартует отдельным «поставим Vitest». Раннер уже стоит. Шаг 94 считается закрытым, когда на месте слотов 17, 18 и 80 из таблицы шага 1 есть функции и тесты, и job `quality` их гоняет.

Зачем: уверенность в шагах карты — это красный CI на сломанном пороге дефицита, а не ещё один абзац в руководстве.

Сделано, когда: чеклист отмечен в PR, который включает Actions, и следующий рабочий PR по IMPROVEMENTS уже идёт по этому конвейеру.

---

## Вне этой карты

Не делать здесь:

- общий HTTP-клиент, экран штрихкода, камеру, темы и остальные шаги 1–100
- рендер-тесты компонентов и e2e
- `eas build` в GitHub Actions
- правку [doc/DEVELOPMENT_GUIDE.md](doc/DEVELOPMENT_GUIDE.md) (это шаг 11 IMPROVEMENTS); после зелёного CI в гайд достаточно одной ссылки на этот файл, и это уже часть того шага, не этого
