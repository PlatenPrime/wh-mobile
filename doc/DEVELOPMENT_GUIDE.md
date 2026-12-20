# Руководство по разработке мобильного приложения

## Содержание

1. [Технологический стек](#технологический-стек)
2. [Архитектура проекта](#архитектура-проекта)
3. [Паттерны разработки](#паттерны-разработки)
4. [Стилизация и темизация](#стилизация-и-темизация)
5. [Навигация и роутинг](#навигация-и-роутинг)
6. [Работа с данными](#работа-с-данными) — в т.ч. [backend API docs](./backend/README.md)
7. [Правила и конвенции](#правила-и-конвенции)
8. [Android release (Google Play)](#android-release-google-play)

---

## Технологический стек

### Основные технологии

- **Expo** (~58.1.2) - фреймворк для разработки React Native приложений
- **React Native** (0.88.2) - кроссплатформенная разработка
- **TypeScript** (~6.0.3) - типизация кода
- **Expo Router** (~58.0.35) - file-based routing для навигации

### Ключевые библиотеки

#### Управление состоянием и данными

- **@tanstack/react-query** (^5.108.6) - управление серверным состоянием, кеширование, синхронизация
- **React Hook Form** (^7.93.0) - управление формами
- **Zod** (^4.6.7) - валидация схем и типизация

#### UI и стилизация

- **NativeWind** (^4.2.7) - Tailwind CSS для React Native
- **@/components/themed** - themed UI-компоненты проекта
- **@expo/vector-icons** (^15.1.1) - иконки

#### Навигация

- **@react-navigation/native** (^7.5.3) - навигация
- **@react-navigation/bottom-tabs** (^7.22.1) - табы

#### Анимации и жесты

- **react-native-reanimated** (4.8.1) - анимации
- **react-native-gesture-handler** (~3.5.1) - обработка жестов
- **react-native-worklets** (0.14.1) - worklets для Reanimated 4

#### Безопасность и хранение

- **expo-secure-store** (~58.0.4) - безопасное хранение токенов
- **@react-native-async-storage/async-storage** (3.1.1) - локальное хранилище

---

## Архитектура проекта

### Модульная структура

Проект организован по модульному принципу. Каждый модуль представляет собой функциональную область приложения и содержит:

```
modules/
  {module-name}/
    api/
      hooks/
        queries/      # React Query hooks для запросов
        mutations/    # React Query hooks для мутаций
      services/
        queries/      # Функции для GET запросов
        mutations/    # Функции для POST/PUT/DELETE запросов
      types/
        dto.ts        # TypeScript типы для API
    components/
      actions/        # Header actions (регистрация экшенов хедера + связанные диалоги)
      cards/          # Карточки для отображения данных
      containers/     # Контейнеры с логикой
      dialogs/        # Модальные окна
      elements/       # Переиспользуемые элементы
      fetchers/       # Компоненты для загрузки данных
      forms/          # Формы с валидацией
      lists/          # Списки элементов
      shared/         # Общие компоненты модуля
    constants/        # Константы модуля
```

### Организация файлов

#### Корневые директории

- `app/` - файлы роутинга (Expo Router file-based routing)
- `components/` - общие компоненты приложения
  - `layout/` - компоненты макета (header, sidebar, page-layout)
  - `shared/` - переиспользуемые компоненты
  - `themed/` - базовые UI-компоненты с поддержкой темы (`Themed*`)
- `modules/` - функциональные модули
- `providers/` - провайдеры контекста (Theme, Auth, Query)
- `constants/` - глобальные константы
- `hooks/` - переиспользуемые хуки

### Принципы разделения ответственности

1. **Модульность** - каждая функциональная область изолирована в своем модуле
2. **Разделение слоев** - четкое разделение между API, бизнес-логикой и представлением
3. **Переиспользование** - общие компоненты выносятся в `components/` или `modules/{module}/components/shared/`
4. **Типизация** - все данные типизированы через TypeScript и Zod схемы

---

## Паттерны разработки

### Fetcher → Container → View

Проект использует трехслойную архитектуру компонентов:

#### 1. Fetcher (Загрузчик данных)

**Назначение**: Загрузка данных, обработка состояний загрузки и ошибок

**Правила**:

- Использует React Query hooks для получения данных
- Обрабатывает состояния: `isLoading`, `error`, `data`
- Показывает скелетоны во время загрузки
- Передает данные в Container компонент
- Может принимать кастомные Container и Skeleton компоненты через props

**Пример**:

```typescript
// modules/arts/components/fetchers/art-fetcher/ArtFetcher.tsx
import { ErrorView } from "@/components/error-view/ErrorView";
import { EmptyView } from "@/components/empty-view/EmptyView";

export function ArtFetcher({
  artikul,
  ContainerComponent = ArtContainer,
  SkeletonComponent = ArtContainerSkeleton,
}: ArtFetcherProps) {
  const { data, isLoading, error, refetch } = useOneArtQuery(artikul);

  if (isLoading) return <SkeletonComponent />;
  if (error) return <ErrorView error={error} onRetry={() => void refetch()} />;
  if (!data?.exists) {
    return (
      <EmptyView
        title="Артикул не знайдено"
        message="Артикул з таким кодом не існує або був видалений"
        onRetry={() => void refetch()}
      />
    );
  }

  return <ContainerComponent artData={data.data!} />;
}
```

#### 2. Container (Контейнер с логикой)

**Назначение**: Бизнес-логика, состояние, обработка событий

**Правила**:

- Содержит всю логику компонента (хуки, вычисления, обработчики)
- Управляет локальным состоянием (`useState`, `useEffect`)
- Вызывает мутации и обрабатывает их результаты
- Передает данные и колбэки в View компонент

#### Actions (Header Actions)

**Назначение**: Регистрация действий хедера (`useRegisterHeaderActions`) и связанные с ними диалоги/side-effects, чтобы не смешивать это с контентом экрана.

**Правила**:

- `useRegisterHeaderActions` должен жить только в `modules/*/components/actions/*`.
- Actions-компонент может быть Container/View:
  - `*HeaderActions.tsx` — логика, state, side-effects
  - `*HeaderActionsView.tsx` — только рендер (без хуков)
- На экран/контейнер подключается одним компонентом: `<XxxHeaderActions />`.

**Пример**:

```typescript
// modules/arts/components/containers/art-container/ArtContainer.tsx
export function ArtContainer({ artData }: ArtContainerProps) {
  const [updateLimitDialogOpen, setUpdateLimitDialogOpen] = useState(false);

  return (
    <>
      <ArtHeaderActions artData={artData} />
      <ArtContainerView artData={artData} />
    </>
  );
}
```

#### 3. View (Презентационный компонент)

**Назначение**: Только рендеринг UI, без логики

**КРИТИЧЕСКИ ВАЖНО**: Компоненты с суффиксом `View` должны быть **чистыми презентационными компонентами** без логики.

**Что НЕ должно быть в View компонентах**:

- ❌ Хуки React (`useState`, `useEffect`, `useColorScheme`, `useQuery` и т.д.)
- ❌ Вычисления и бизнес-логика
- ❌ Обращения к API
- ❌ Условная логика (кроме простых условных рендеров)
- ❌ Обработка данных (`.map()`, `.filter()`, `.find()` и т.д.)

**Что ДОЛЖНО быть в View компонентах**:

- ✅ Только рендеринг UI
- ✅ Получение данных через props
- ✅ Вызов колбэков через props
- ✅ Простые условные рендеры (`{condition && <Component />}`)

**Пример**:

```typescript
// modules/arts/components/containers/art-container/ArtContainerView.tsx
export function ArtContainerView({
  artData,
  updateLimitDialogOpen,
  setUpdateLimitDialogOpen,
}: ArtContainerViewProps) {
  return (
    <>
      <ScrollView className="flex-1" contentContainerClassName="p-4 gap-4">
        <ArtDetailCard artData={artData} />
      </ScrollView>
      <UpdateArtLimitDialog
        artData={artData}
        open={updateLimitDialogOpen}
        onOpenChange={setUpdateLimitDialogOpen}
      />
    </>
  );
}
```

**Преимущества такого подхода**:

1. **Тестируемость** - View компоненты легко тестировать, так как они чистые функции
2. **Переиспользование** - View компоненты можно использовать в разных контекстах
3. **Разделение ответственности** - логика отделена от представления
4. **Производительность** - легче оптимизировать и мемоизировать

### Структура API слоя

#### Services (Сервисы)

**Назначение**: Чистые функции для выполнения HTTP запросов

**Правила**:

- Используют `fetch` API
- Получают токен из auth storage
- Обрабатывают ошибки и возвращают типизированные данные
- Поддерживают `AbortSignal` для отмены запросов

**Пример**:

```typescript
// modules/rows/api/services/queries/getRows.ts
export const getRows = async ({
  signal,
}: {
  signal?: AbortSignal;
}): Promise<RowDto[]> => {
  const token = await getItem("auth_token");
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${SERVER_URL}rows`, {
    method: "GET",
    headers,
    signal,
  });

  if (!res.ok) {
    throw new Error("Failed to fetch rows");
  }

  return res.json() as Promise<RowDto[]>;
};
```

#### Hooks (React Query хуки)

**Назначение**: Обертки над React Query для удобного использования в компонентах

**Правила**:

- Используют `useQuery` для GET запросов
- Используют `useMutation` для POST/PUT/DELETE запросов
- Определяют `queryKey` для кеширования
- Настраивают `enabled`, `staleTime` и другие опции
- Передают `signal` в сервисы для поддержки отмены

**Пример**:

```typescript
// modules/rows/api/hooks/queries/useRowsQuery.tsx
export function useRowsQuery() {
  return useQuery<RowDto[]>({
    queryKey: ["rows"],
    queryFn: ({ signal }) => getRows({ signal }),
    enabled: true,
    staleTime: 5 * 60 * 1000, // 5 минут
  });
}
```

### Работа с формами

#### React Hook Form + Zod

**Назначение**: Управление формами с валидацией

**Правила**:

1. Создавать Zod схему в отдельном файле `schema.ts`
2. Использовать `zodResolver` для интеграции с React Hook Form
3. Типизировать данные формы через `z.infer<typeof schema>`
4. Использовать `Controller` для кастомных компонентов
5. Обрабатывать ошибки валидации и серверные ошибки

**Пример схемы**:

```typescript
// modules/arts/components/forms/update-art-limit-form/schema.ts
import { z } from "zod";

export const updateArtLimitSchema = z.object({
  limit: z
    .number()
    .min(0, "Ліміт не може бути від'ємним")
    .max(999999, "Ліміт не може перевищувати 999999"),
});

export type UpdateArtLimitFormData = z.infer<typeof updateArtLimitSchema>;
```

**Пример формы**:

```typescript
const form = useForm<UpdateArtLimitFormData>({
  resolver: zodResolver(updateArtLimitSchema),
  mode: "onSubmit",
  reValidateMode: "onChange",
  defaultValues: {
    limit: artData.limit || 0,
  },
});

const onSubmit = async (data: UpdateArtLimitFormData) => {
  try {
    await updateMutation.mutateAsync({ id, data });
    onSuccess();
  } catch (error) {
    form.setError("root", {
      message: error instanceof Error ? error.message : "Помилка",
    });
  }
};
```

---

## Стилизация и темизация

### NativeWind (Tailwind CSS для React Native)

**Конфигурация**: `tailwind.config.js`

**Правила использования стилей**:

- ✅ Используй `gap` для создания промежутков между элементами
- ❌ НЕ используй `space-x` или `space-y` - они не работают корректно в React Native
- Используй `className` для применения стилей
- Комбинируй Tailwind классы с инлайн стилями при необходимости

**Пример**:

```typescript
// ✅ ПРАВИЛЬНО
<View className="flex-row gap-4">
  <Button />
  <Button />
</View>

// ❌ НЕПРАВИЛЬНО
<View className="flex-row space-x-4">
  <Button />
  <Button />
</View>
```

### Работа с темой

#### Цветовая схема

Тема определена в `constants/theme.ts`:

- `Colors.light` - цвета для светлой темы
- `Colors.dark` - цвета для темной темы
- `SemanticColors` - семантические цвета для UI компонентов (card, dialog, error и т.д.)

#### Централизованная система темизации

Для работы с темами в переиспользуемых компонентах используется централизованная система:

##### Хук `useThemeColors`

**Назначение**: Централизованное получение цветов темы для текущей темы (light/dark)

**Расположение**: `hooks/use-theme-colors.ts`

**Использование**:

```typescript
import { useThemeColors } from "@/hooks/use-theme-colors";
import { ThemedBox, ThemedText } from "@/components/themed";

function MyComponent() {
  const { card, dialog, text, error } = useThemeColors();

  return (
    <ThemedBox
      style={{
        backgroundColor: card.bg,
        borderColor: card.border,
      }}
    >
      <ThemedText style={{ color: text.primary }}>Текст</ThemedText>
    </ThemedBox>
  );
}
```

**Доступные цвета**:

- `card.bg`, `card.border` - цвета для карточек
- `dialog.bg`, `dialog.border` - цвета для диалогов
- `error.bg`, `error.border`, `error.text` - цвета для ошибок
- `sidebar.border` - цвет границы sidebar
- `text.primary`, `text.icon` - цвета текста
- `background.primary` - основной цвет фона
- `placeholder` - цвет placeholder текста
- `switch.track`, `switch.thumb` - цвета для Switch
- `static.*` - статические цвета (не зависят от темы)

##### Компонент `ThemedCard`

**Назначение**: Базовый компонент карточки с автоматической поддержкой темы

**Расположение**: `components/themed/themed-card.tsx`

**Варианты**:

- `default` - базовая карточка с закругленными углами
- `outlined` - карточка с границей
- `elevated` - карточка с тенью

**Использование**:

```typescript
import { ThemedCard, ThemedText } from "@/components/themed";

// Автоматически применяет тему
<ThemedCard variant="outlined" className="p-4">
  <ThemedText>Содержимое карточки</ThemedText>
</ThemedCard>

// С кастомными стилями
<ThemedCard
  variant="default"
  className="p-2"
  style={{ padding: 16 }} // Переопределяет базовые стили
>
  <ThemedText>Кастомная карточка</ThemedText>
</ThemedCard>
```

**Преимущества**:

- Автоматическое применение цветов темы
- Поддержка вариантов (default, outlined, elevated)
- Возможность кастомизации через `className` и `style`
- Типизированные пропсы

##### Утилиты для работы со стилями

**Расположение**: `utils/theme-styles.ts`

**Функции**:

- `combineThemeStyles(baseStyles, customStyles)` - комбинирует базовые стили темы с кастомными
- `createCardStyles(bgColor, borderColor?, additionalStyles?)` - создает стили для карточки

**Использование**:

```typescript
import { combineThemeStyles, createCardStyles } from "@/utils/theme-styles";
import { useThemeColors } from "@/hooks/use-theme-colors";

function MyComponent() {
  const { card } = useThemeColors();

  // Комбинирование стилей
  const baseStyles = { backgroundColor: card.bg, borderColor: card.border };
  const customStyles = { padding: 16 };
  const combined = combineThemeStyles(baseStyles, customStyles);

  // Или использование готовой функции
  const cardStyles = createCardStyles(card.bg, card.border, { padding: 16 });

  return <ThemedBox style={combined}>...</ThemedBox>;
}
```

#### Принципы использования темы

##### Для базовых компонентов (ThemedCard, ThemedButton)

Используй готовые компоненты с поддержкой темы из коробки:

```typescript
// ✅ ПРАВИЛЬНО - автоматическая поддержка темы
import { ThemedCard, ThemedButton } from '@/components/themed';

<ThemedCard variant="outlined" className="p-4">
  <ThemedButton variant="default">Кнопка</ThemedButton>
</ThemedCard>
```

##### Для кастомизации через пропсы

Используй `className` и `style` для дополнительной кастомизации:

```typescript
<ThemedCard
  variant="outlined"
  className="p-4 rounded-xl" // Дополнительные Tailwind классы
  style={{ margin: 8 }} // Дополнительные inline стили
>
  ...
</ThemedCard>
```

##### Для специфичных случаев

Используй хук `useThemeColors` для получения цветов и применения через `style`:

```typescript
import { useThemeColors } from "@/hooks/use-theme-colors";
import { ThemedBox } from "@/components/themed";

function CustomComponent() {
  const { card, error } = useThemeColors();

  return (
    <ThemedBox
      className="p-2 rounded-lg"
      style={{
        backgroundColor: card.bg,
        borderColor: error.border,
      }}
    >
      ...
    </ThemedBox>
  );
}
```

#### Миграция существующих компонентов

При обновлении существующих компонентов для использования новой системы:

**Было**:

```typescript
import { useTheme } from "@/providers/theme-provider";
import { SemanticColors } from "@/constants/theme";

function PosCardView() {
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";
  const bgColor =
    theme === "light"
      ? SemanticColors.card.bg.light
      : SemanticColors.card.bg.dark;
  const borderColor =
    theme === "light" ? SemanticColors.card.border.light : undefined;

  return (
    <ThemedBox
      className="p-2 rounded-lg border"
      style={{ backgroundColor: bgColor, borderColor: borderColor }}
    >
      ...
    </ThemedBox>
  );
}
```

**Стало**:

```typescript
import { ThemedCard } from "@/components/themed";

function PosCardView() {
  return (
    <ThemedCard variant="outlined" className="p-2">
      ...
    </ThemedCard>
  );
}
```

#### Themed компоненты

Используй готовые компоненты из `@/components/themed` для автоматической поддержки темы:

- `ThemedBox`, `ThemedView` — контейнеры
- `ThemedText` — текст
- `ThemedCard` — карточка
- `ThemedButton`, `ThemedPressable` — действия
- `ThemedInput`, `ThemedSwitch` — ввод
- `ThemedHStack`, `ThemedVStack` — раскладка
- `ThemedFlatList`, `ThemedScrollView` — списки и скролл
- `ThemedModal`, `ThemedSpinner` — оверлеи и загрузка
- `ThemedIcon`, `ThemedIconSymbol` — иконки

```typescript
import { ThemedView, ThemedText, ThemedCard } from "@/components/themed";

<ThemedView className="flex-1">
  <ThemedCard variant="outlined">
    <ThemedText type="defaultSemiBold">Заголовок</ThemedText>
  </ThemedCard>
</ThemedView>;
```

### Цветовая палитра

Проект использует расширенную цветовую палитру через CSS переменные:

- `primary`, `secondary`, `tertiary` - основные цвета
- `error`, `success`, `warning`, `info` - семантические цвета
- `typography`, `outline`, `background` - системные цвета

Доступ через Tailwind классы: `bg-primary-500`, `text-error-600`, `border-outline-300`

### Импорты

**Правило**: Используй абсолютные импорты от корня репозитория

**Формат**: `@/path/to/file`

**Пример**:

```typescript
// ✅ ПРАВИЛЬНО
import { useAuth } from "@/modules/auth/api/hooks/useAuth";
import { ThemedView } from "@/components/themed/themed-view";
import { SERVER_URL } from "@/constants/server";

// ❌ НЕПРАВИЛЬНО
import { useAuth } from "../../../modules/auth/api/hooks/useAuth";
```

---

## Навигация и роутинг

### Expo Router (File-based Routing)

**Принцип**: Структура файлов в `app/` определяет структуру роутов

**Структура**:

```
app/
  index.tsx              # / (главная страница)
  login.tsx              # /login
  (tabs)/                # Группа табов
    index.tsx            # /(tabs)/
    arts/
      index.tsx          # /(tabs)/arts
      [artikul].tsx      # /(tabs)/arts/:artikul
  modal.tsx              # /modal (модальное окно)
```

### Защита роутов

#### ProtectedRoute компонент

**Назначение**: Защита страниц от неавторизованных пользователей и проверка прав доступа

**Использование**:

```typescript
import { ProtectedRoute } from "@/modules/auth/components/ProtectedRoute";

// Доступно только авторизованным
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>

// Доступно только админам и выше (с учетом иерархии)
<ProtectedRoute allowedRoles={[RoleType.ADMIN]}>
  <AdminPanel />
</ProtectedRoute>

// Доступно только PRIME (точное совпадение)
<ProtectedRoute allowedRoles={[RoleType.PRIME]} exactMatch>
  <SuperAdminPanel />
</ProtectedRoute>
```

**Параметры**:

- `allowedRoles?: RoleType[]` - разрешенные роли (по умолчанию - все авторизованные)
- `exactMatch?: boolean` - точное совпадение роли без учета иерархии (по умолчанию - false)

**Иерархия ролей**: `PRIME > ADMIN > USER`

### Навигация программно

```typescript
import { useRouter } from "expo-router";

const router = useRouter();

// Переход на страницу
router.push("/arts/12345");

// Замена текущей страницы
router.replace("/login");

// Назад
router.back();
```

---

## Работа с данными

### Backend API (контракт для отдельного репозитория)

Полный self-contained контракт API и сущностей, которыми пользуется mobile:

- Хаб: [backend/README.md](./backend/README.md)
- Быстрый индекс endpoint ↔ service/hook: [backend/client-map.md](./backend/client-map.md)
- Домен / RBAC / HTTP-карточки: [backend/domain-model.md](./backend/domain-model.md), [backend/access-matrix.md](./backend/access-matrix.md), [backend/api/](./backend/api/)

При выносе `mobile/` в другой репозиторий этот пакет уезжает вместе с приложением.

### TanStack Query паттерны

#### Query Keys (Ключи запросов)

**Правила**:

- Используй массив для ключей: `["resource"]` или `["resource", { id }]`
- Включай все параметры запроса в ключ для правильного кеширования
- Используй консистентную структуру во всем приложении

**Примеры**:

```typescript
// Простой список
queryKey: ["rows"];

// С параметрами (фабрика: modules/arts/api/hooks/queryKeys.ts)
queryKey: ["arts", "detail", { artikul }];
queryKey: ["row", { rowId }];

// Вложенные ресурсы
queryKey: ["pallet", { palletId }, "poses"];
```

#### Настройка запросов

**Рекомендуемые настройки**:

```typescript
useQuery({
  queryKey: ["resource", { id }],
  queryFn: ({ signal }) => getResource(id, signal),
  enabled: !!id, // Запрос выполняется только если id существует
  staleTime: 5 * 60 * 1000, // 5 минут - данные считаются свежими
  gcTime: 10 * 60 * 1000, // 10 минут - время хранения в кеше
});
```

#### Infinite Queries (Бесконечная прокрутка)

Для списков с пагинацией:

```typescript
const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
  useInfiniteQuery({
    queryKey: ["arts", "infinite", { limit, search }],
    queryFn: ({ pageParam = 0, signal }) =>
      getArts({ page: pageParam, search, signal }),
    getNextPageParam: (lastPage, pages) =>
      lastPage.hasNext ? pages.length : undefined,
    initialPageParam: 0,
  });
```

#### Mutations (Мутации)

```typescript
const mutation = useMutation({
  mutationFn: (data: CreateRowData) => createRow(data),
  onSuccess: () => {
    // Инвалидировать связанные запросы
    queryClient.invalidateQueries({ queryKey: ["rows"] });
  },
  onError: (error) => {
    // Обработка ошибок
    console.error("Ошибка создания:", error);
  },
});

// Использование
await mutation.mutateAsync({ title: "Новая строка" });
```

### Обработка ошибок и состояний загрузки

#### Стандартные состояния

Порядок веток в fetcher: loading → error → empty/`exists: false` → container.

```typescript
import { ErrorView } from "@/components/error-view/ErrorView";
import { EmptyView } from "@/components/empty-view/EmptyView";
// classifyApiError живёт в lib/api/classify-api-error.ts — ErrorView вызывает его сам

const { data, isLoading, error, refetch } = useQuery(...);

if (isLoading) return <SkeletonComponent />;

if (error) {
  return <ErrorView error={error} onRetry={() => void refetch()} />;
}

if (!data?.exists) {
  return (
    <EmptyView
      title="Не знайдено"
      message="Ресурс не існує або був видалений"
      onRetry={() => void refetch()}
    />
  );
}

return <ContainerComponent data={data.data} />;
```

Не печатать сырой `error.message` в UI — классификатор даёт UA-тексты для 403 / сети / 5xx / timeout.

#### Обработка ошибок в сервисах

Сервисы ходят через `apiRequest` (`lib/api/http-client.ts`) и получают `ApiError` с HTTP `status`. Не бросать голый `new Error("Failed to fetch…")`.

### Pull-to-Refresh (Обновление потягиванием)

**Правило**: Все компоненты со списками (`FlatList`) и скроллируемым контентом (`ScrollView`) ДОЛЖНЫ поддерживать pull-to-refresh по умолчанию.

**Реализация**:

1. **Fetcher компоненты** должны извлекать `refetch` и `isRefetching` из React Query hooks и передавать их в Container
2. **Container компоненты** должны передавать `refreshing` и `onRefresh` в View компоненты
3. **View компоненты** должны использовать `RefreshControl` с `refetch` для обновления данных

**Пример для FlatList**:

```typescript
// View компонент
import { RefreshControl } from "react-native";
import { ThemedFlatList } from "@/components/themed";

interface MyListViewProps {
  data: Item[];
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function MyListView({
  data,
  refreshing = false,
  onRefresh,
}: MyListViewProps) {
  return (
    <ThemedFlatList
      data={data}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
      // ... другие props
    />
  );
}
```

**Пример для ScrollView**:

```typescript
// View компонент
import { RefreshControl } from "react-native";
import { ThemedScrollView } from "@/components/themed";

interface MyContainerViewProps {
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function MyContainerView({
  refreshing = false,
  onRefresh,
}: MyContainerViewProps) {
  return (
    <ThemedScrollView
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
      // ... другие props
    />
  );
}
```

**Поток данных**:

```typescript
// Fetcher: извлекает refetch и isRefetching из query hook
const { data, refetch, isRefetching } = useQuery(...);

// Container: получает refreshing и onRefresh, передает в View
<ContainerComponent
  data={data}
  refreshing={isRefetching}
  onRefresh={() => void refetch()}
/>

// View: использует RefreshControl
<FlatList
  refreshControl={
    onRefresh ? (
      <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
    ) : undefined
  }
/>
```

**Особенности для Infinite Queries**:

Для `useInfiniteQuery` функция `refetch()` автоматически сбросит пагинацию и загрузит данные заново с первой страницы:

```typescript
const { data, refetch, isRefetching } = useInfiniteQuery(...);

// refetch() автоматически сбросит пагинацию
<ContainerComponent
  data={flatData}
  refreshing={isRefetching}
  onRefresh={() => void refetch()}
/>
```

---

## Правила и конвенции

### Именование файлов и компонентов

#### Файлы

- **Компоненты**: PascalCase - `ArtContainer.tsx`, `ArtContainerView.tsx`
- **Хуки**: camelCase с префиксом `use` - `useRowsQuery.tsx`, `useAuth.ts`
- **Сервисы**: camelCase - `getRows.ts`, `createRow.ts`
- **Типы**: camelCase - `dto.ts`, `types.ts`
- **Константы**: UPPER_SNAKE_CASE - `SERVER_URL`, `ROLES`

#### Компоненты

- **Container**: `{Resource}Container` - `ArtContainer`, `RowsContainer`
- **View**: `{Resource}ContainerView` - `ArtContainerView`, `RowsContainerView`
- **Fetcher**: `{Resource}Fetcher` - `ArtFetcher`, `RowsFetcher`
- **Card**: `{Resource}Card` или `{Resource}DetailCard` - `ArtDetailCard`, `ArtsGridCard`
- **Form**: `{Action}{Resource}Form` - `UpdateArtLimitForm`, `CreateRowForm`
- **Dialog**: `{Action}{Resource}Dialog` - `UpdateArtLimitDialog`

### Структура модулей

Каждый модуль должен следовать стандартной структуре:

```
modules/{module-name}/
  api/
    hooks/
      queries/
        use{Resource}Query.tsx
        use{Resource}ByIdQuery.tsx
      mutations/
        useCreate{Resource}Mutation.tsx
        useUpdate{Resource}Mutation.tsx
    services/
      queries/
        get{Resource}s.ts
        get{Resource}ById.ts
      mutations/
        create{Resource}.ts
        update{Resource}.ts
    types/
      dto.ts
  components/
    containers/
      {resource}-container/
        {Resource}Container.tsx
        {Resource}ContainerView.tsx
        {Resource}ContainerSkeleton.tsx
    fetchers/
      {resource}-fetcher/
        {Resource}Fetcher.tsx
    # ... другие типы компонентов
```

### Обработка ошибок

1. **В сервисах**: Бросай `Error` с понятным сообщением
2. **В формах**: Используй `form.setError()` для отображения ошибок
3. **В компонентах**: Показывай пользователю понятные сообщения об ошибках
4. **Логирование**: Используй `console.error()` для отладки, но не в production

### Типизация

1. **Все данные API**: Типизируй через TypeScript интерфейсы/типы
2. **Props компонентов**: Всегда определяй интерфейсы для props
3. **Формы**: Используй `z.infer<typeof schema>` для типов данных форм
4. **Функции**: Типизируй параметры и возвращаемые значения

**Пример**:

```typescript
// ✅ ПРАВИЛЬНО
interface ArtContainerProps {
  artData: ArtDto;
}

export function ArtContainer({ artData }: ArtContainerProps) {
  // ...
}

// ❌ НЕПРАВИЛЬНО
export function ArtContainer({ artData }: any) {
  // ...
}
```

### Комментарии и документация

1. **JSDoc для компонентов**: Документируй сложные компоненты и функции
2. **Комментарии для сложной логики**: Объясняй неочевидные решения
3. **Примеры использования**: Добавляй примеры в JSDoc для переиспользуемых компонентов

**Пример**:

```typescript
/**
 * Компонент для защиты роутов от неавторизованных пользователей
 * и проверки прав доступа на основе ролей
 *
 * @example
 * <ProtectedRoute allowedRoles={[RoleType.ADMIN]}>
 *   <AdminPanel />
 * </ProtectedRoute>
 */
export function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  // ...
}
```

### Производительность

1. **Мемоизация**: Используй `useMemo` и `useCallback` для тяжелых вычислений и функций
2. **Ленивая загрузка**: Используй `React.lazy` для больших компонентов
3. **Оптимизация списков**: Используй `FlatList` или `VirtualizedList` для длинных списков
4. **Кеширование**: Настраивай `staleTime` и `gcTime` в React Query

### Безопасность

1. **Токены**: `auth_token` / `auth_user` только через `modules/auth/utils/storage.ts`. На iOS/Android — `expo-secure-store`; на Expo web SecureStore недоступен, поэтому тот же слой пишет в `localStorage`. В `AsyncStorage` — черновики форм, prefs, recents; туда токен не класть.
2. **Логи**: журнал API (`logApiError`) пишет method / path / status / message — без `Authorization` и тела login.
3. **Валидация**: Всегда валидируй пользовательский ввод через Zod
4. **Защита роутов**: Используй `ProtectedRoute` для всех приватных страниц
5. **Проверка прав**: Проверяй права доступа на клиенте и сервере

---

## Каталог: единый поиск и сканер

`GET arts?search=` ищет по названию, артикулу и **`Art.bar`** (строка штрихкода товара). Отдельного `arts/bar` и query `bar` нет.

- Ручной ввод и камера пишут в один state `search` ([ArtsFetcher](../modules/arts/components/fetchers/arts-fetcher/ArtsFetcher.tsx) → [SearchPanel](../modules/arts/components/shared/search-panel/SearchPanel.tsx)).
- Скан только нормализует код (`normalizeBar` / `applyScanToSearch`) и вставляет его в поле; отдельного API/маршрута сканер не вызывает.
- **`Art.bar`** (артикул) ≠ **`Zone.bar`** (числовой штрихкод зоны в API зон).

Адрес API: прод по умолчанию в [constants/default-server-url.js](../constants/default-server-url.js) → `extra.serverUrl` в [app.config.ts](../app.config.ts) → [constants/server.ts](../constants/server.ts). Локальный оверрайд — скопировать [.env.example](../.env.example) в `.env` и раскомментировать `EXPO_PUBLIC_SERVER_URL` (localhost). Без `.env` всегда прод. (Файл `.js`, не `.ts`: Expo грузит `app.config` как CJS.)

---

## Android release (Google Play)

Managed workflow + EAS. Package: `com.platenprime.btwmobile`. Версии в `app.config.ts` (`version` / `android.versionCode`) и `package.json` (`version`) должны совпадать по semver.

### Требования

- Node.js ≥ 22
- EAS CLI (`npm i -g eas-cli` или `npx eas-cli`)
- Логин: `eas login`, проект уже привязан (`extra.eas.projectId` в `app.config.ts`)

### Перед сборкой

1. Bump в `app.config.ts`: `version` и `android.versionCode` (versionCode только вверх)
2. Синхронизируй `package.json` → `version`
3. Иконки/splash — PNG (`assets/images/icon.png`, `android-icon-*.png`, `splash-icon.png`)
4. Выровняй deps под SDK 58:

```bash
  npm install
  npx expo-doctor
  npx expo install --fix
```

### Новое native-разрешение (камера и дальше)

Новое permission (например камера из `expo-camera`) **не подтягивается OTA** — нужен новый бинарник EAS (`npm run bap` / `npm run ba`), не только JS-обновление.

Чеклист перед таким релизом:

1. Поднять `version` и `android.versionCode` в `app.config.ts` (+ sync `package.json`)
2. Проверить UA-текст `cameraPermission` в плагине `expo-camera`
3. На Android-устройстве: скан этикетки → код в поле поиска каталога
4. Тот же код вручную в поле → тот же список, что после скана

### Сборка

```bash
# Preview APK (внутренняя проверка)
npm run bap

# Production AAB для Google Play
npm run ba
```

Profiles: `preview` → APK, `production` → `app-bundle` (см. `eas.json`). URL API на EAS берётся из `app.config.ts` (прод-дефолт); локальный `.env` в бинарник EAS не попадает.

### Upload

AAB из EAS → Google Play Console (ручная загрузка) или `eas submit --platform android --profile production` после настройки credentials.

SDK 58 по умолчанию target/compile **API 36** — соответствует требованиям Play (с 31 авг 2026).

---

## Полезные ссылки

- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [React Hook Form Documentation](https://react-hook-form.com/)
- [Zod Documentation](https://zod.dev/)
- [NativeWind Documentation](https://www.nativewind.dev/)
- [EAS Build](https://docs.expo.dev/build/introduction/)
- [Google Play target API](https://developer.android.com/google/play/requirements/target-sdk)

---

## Чеклист для нового модуля

При создании нового модуля убедись, что:

- [ ] Создана структура директорий согласно стандарту
- [ ] Определены типы в `api/types/dto.ts`
- [ ] Созданы сервисы для всех API endpoints
- [ ] Созданы React Query hooks для всех запросов
- [ ] Реализованы Fetcher компоненты
- [ ] Реализованы Container компоненты с логикой
- [ ] Реализованы View компоненты (чистые, без логики)
- [ ] Добавлены Skeleton компоненты для состояний загрузки
- [ ] Реализованы формы с валидацией (если нужны)
- [ ] Добавлена обработка ошибок
- [ ] Все компоненты типизированы
- [ ] Используются абсолютные импорты (`@/`)

---

## Типичные ошибки и их решения

### Скелетоны загрузки

В проекте нет компонента `Skeleton`. Для состояний загрузки используй `ThemedBox` с инлайн размерами и классом `bg-secondary-300`.

**Правильный подход**:

```typescript
// ✅ ПРАВИЛЬНО - используй ThemedBox с инлайн стилями
import { ThemedBox } from "@/components/themed";

export function MyCardSkeleton() {
  return (
    <ThemedBox className="p-4 rounded-lg border border-outline-50 bg-background-0">
      <ThemedBox className="gap-2">
        <ThemedBox
          className="rounded bg-secondary-300"
          style={{ height: 24, width: "75%" }}
        />
        <ThemedBox className="gap-1">
          <ThemedBox
            className="rounded bg-secondary-300"
            style={{ height: 16, width: "100%" }}
          />
          <ThemedBox className="h-px bg-outline-200 my-1" />
          <ThemedBox
            className="rounded bg-secondary-300"
            style={{ height: 16, width: "100%" }}
          />
        </ThemedBox>
      </ThemedBox>
    </ThemedBox>
  );
}
```

**Примеры**:

- `modules/pallets/components/cards/pallet-card/PalletCardSkeleton.tsx`
- `modules/defs/components/cards/def-card/DefCardSkeleton.tsx`
- `modules/arts/components/cards/art-detail-card/ArtDetailCardSkeleton.tsx`

**Правила**:

1. ✅ Используй `ThemedBox` с инлайн стилями для размеров
2. ✅ Используй класс `bg-secondary-300` для цвета скелетона
3. ✅ Используй класс `rounded` для закругления углов
4. ❌ НЕ импортируй несуществующий `Skeleton`
5. ❌ НЕ задавай размеры скелетона только Tailwind-классами (`h-6`, `w-3/4`)

---

_Последнее обновление: 2026-12-14_
