# Манскова Алёна, описание доработок Итогового проекта

## 1) Архитектура и структура

- `shared/ui` очищен до презентационных компонентов.
- Feature-логика разнесена по `features/*`.
- Авторизационные формы перенесены в `features/auth/*`.
- Хуки бизнес-логики перенесены в feature-слой (`features/cart/hooks/*`, `features/search/hooks/*`, `features/products/*`).

#### Расширен `shared/ui` как презентационный слой

Добавлены/оформлены презентационные компоненты:

- `src/shared/ui/Button`
- `src/shared/ui/Input`
- `src/shared/ui/Loader`
- `src/shared/ui/Select`
- `src/shared/ui/Modal`

Удалены из `shared/ui` компоненты с feature-логикой (перенесены в `features/*`):

- `src/shared/ui/LikeButton`
- `src/shared/ui/CartCounter`
- `src/shared/ui/CartCounter`
- `src/shared/ui/ProductCartCounter`
- `src/shared/ui/ProductCartCounter`
- `src/shared/ui/ButtonBack`
- `src/shared/ui/LoadMore`
- `src/shared/ui/Sort`
- `src/shared/ui/Card`

Созданы/перенесены feature-пакеты:

- Auth:
  - `src/features/auth/SignInForm`
  - `src/features/auth/SignUpForm`
- Cart:
  - `src/features/cart/CartCounter`
  - `src/features/cart/ProductCartCounter`
  - `src/features/cart/hooks/useAddToCart`
- Likes:
  - `src/features/likes/LikeButton`
- Navigation:
  - `src/features/navigation/ButtonBack/*`
- Products:
  - `src/features/products/Card`
  - `src/features/products/Sort`
  - `src/features/products/LoadMore`
- Search:
  - `src/features/search`

#### C. Уменьшение prop-chain

- `src/shared/store/hooks/useProducts.ts`
  - В одном хуке собрана вся логика по списку товаров: получение данных, поиск, фильтрация и подготовка списка для отображения.
  - Компонентам больше не нужно самим решать, как именно фильтровать и откуда брать список — они получают уже готовый результат.
  - Для страницы `/favorites` сделано отдельное поведение: на избранное больше не влияют глобальные поиск и пагинация из общего каталога.

- `src/shared/store/api/productsApi.ts`
  - Вся работа с товарами вынесена в один API-слой: загрузка списка/деталей, лайки и отзывы теперь находятся в одном месте.
  - За счет этого меньше дублирования в разных частях приложения и проще поддерживать изменения по продуктам.
  - Добавлена ручка создания отзыва: `POST /reviews/leave/{productId}` с телом `{ rating, text }`.
  - Ручка возвращает созданный отзыв (`Review`) и триггерит обновление карточки товара через `invalidate tags`.

- `src/shared/store/api/userApi.ts`
  - Профиль пользователя вынесен в отдельный API (`/users/me`), чтобы данные пользователя загружались независимо от других запросов.

- `src/widgets/Header/ui/Header.tsx`
  - Счетчики в шапке (например, избранное/корзина) теперь берутся напрямую из store/query.
  - Убран глубокий проброс props через несколько уровней компонентов.

- `src/widgets/ReviewList/ui/ReviewForm/ReviewForm.tsx`
  - Отправка формы отзыва подключена через `useActionState`.
  - В action вызывается `addReview({ productId, rating, text })`, после успеха форма сбрасывается.

## 2) Оптимизация рендеров


#### `React.memo`

- `src/features/products/Card/ui/Card.tsx`
- `src/features/products/Card/ui/Price/ui/Price.tsx`
- `src/features/likes/LikeButton/ui/LikeButton.tsx`
- `src/features/cart/CartCounter/ui/CartCounter.tsx`
- `src/features/cart/ProductCartCounter/ui/ProductCartCounter.tsx`
- `src/widgets/Header/ui/Header.tsx`
- `src/widgets/ReviewList/ui/ReviewList.tsx`
- `src/pages/CartPage/ui/CartItem/ui/CartItem.tsx`
- `src/pages/CartPage/ui/CartList/ui/CartList.tsx`

- `Card`/`Price`/`LikeButton`:
  - карточка и ее подкомпоненты не перерисовываются без изменения входных данных.
- `CartItem`/`CartList`/`CartCounter`:
  - при изменении одной позиции корзины не дергаются все дочерние элементы без необходимости.
- `Header`:
  - уменьшение лишних рендеров при неизменных селекторах/handlers.
- `ReviewList`:
  - список отзывов не пересобирается без изменения массива `product.reviews`.

####`useMemo/useCallback`

- `src/features/products/Card/ui/Card.tsx`
  - мемоизация списка tags
  - memoized add-to-cart handler
- `src/features/products/Sort/ui/Sort.tsx`
  - memoized options + onChange handler
- `src/pages/CartPage/ui/CartAmount/ui/CartAmount.tsx`
  - memoized расчет total/discount
  - memoized submit handler
- `src/widgets/ReviewList/ui/ReviewList.tsx`
  - memoized render списка отзывов
- `src/widgets/Header/ui/Header.tsx`
  - memoized вычисление count
  - memoized handlers modal/logout

Пример лишних ререндеров до рефакторинга:

<img src="demo/before-memo.gif" width="400" alt="Пример лишних ререндеров">

И после:

<img src="demo/after-memo.gif" width="400" alt="После мемоизации">

## 3) React.Portal для модалок

- `src/shared/ui/Modal/ui/ModalContainer.tsx`
  - создает контейнер `modal-root` и overlay в `document.body`, если отсутствуют
- `src/shared/ui/Modal/ui/Modal.tsx`
  - рендер через `createPortal`
  - закрытие по ESC
  - закрытие кликом вне модалки
  - установка фокуса на кнопку закрытия при открытии
  - возврат фокуса на trigger при закрытии
- `src/shared/ui/Modal/config.ts`
  - `MODAL_CONTAINER_ID = 'modal-root'`
  - `MODAL_OVERLAY_ID = 'modal-overlay'`
- `src/app/App.tsx`
  - подключен `ModalContainer`
- `src/widgets/Header/ui/Header.tsx`

<img src="demo/modal.gif" width="400" alt="Модальное окно">

## 4) useRef — реальное применение

#### Модалка — refs для DOM и управления фокусом

`src/shared/ui/Modal/ui/Modal.tsx`:

- `const ref = useRef<HTMLDivElement>(null)`
  - ссылка на контейнер модалки для outside click detection
- `const closeButtonRef = useRef<HTMLButtonElement>(null)`
  - начальный фокус на кнопку закрытия
- `const triggerRef = useRef<HTMLElement | null>(null)`
  - хранит элемент-триггер открытия модалки
  - при закрытии возвращает фокус на trigger

#### Автофокус в формах авторизации

- `src/features/auth/SignInForm/ui/SignInForm.tsx`
  - `emailInputRef` + `useEffect(() => emailInputRef.current?.focus(), [])`
- `src/features/auth/SignUpForm/ui/SignUpForm.tsx`

<img src="demo/auth-ref.gif" width="400" alt="Автофокус в формt авторизации">

#### Форма отзыва — `formRef` 

- `src/widgets/ReviewList/ui/ReviewForm/ReviewForm.tsx`
  - `const submitAttemptsRef = useRef(0)` — хранит число попыток отправки без `setState`
  - инкрементируется внутри `useActionState` action и отображается в статусном блоке

<img src="demo/reports.gif" width="400" alt="Число отправленных отзывов">

## 5) React 19 hooks (`useActionState` / `useOptimistic`)

#### `useActionState` в форме отзыва (реальная отправка + auto reset)

Файлы:

- `src/widgets/ReviewList/ui/ReviewForm/ReviewForm.tsx`
  - внедрен `useActionState`
  - форма работает через `action={submitAction}`
  - показ статуса (`success/error`) и pending состояния
  - автоматический reset формы по успеху (`formRef.current?.reset()` + `setRating(0)`)
  - invalidate tags для обновления данных

####`useOptimistic` в лайках

- `src/features/likes/LikeButton/ui/LikeButton.tsx`
  - `useOptimistic` для мгновенного toggling лайка
  - откат при ошибке
- `src/shared/store/slices/likesUi.ts`
  - optimistic delta для счетчика header
- `src/widgets/Header/ui/Header.tsx`
  - интеграция `optimisticDelta` + reset после синхронизации

<img src="demo/likes.gif" width="400" alt="Добавление в избранное">

## 6) Альтернативная сборка: Vite + SWC

В проекте Webpack-сборка заменена на Vite-сборку. Для React используется SWC-плагин, поэтому JSX/TSX в dev-режиме и при production build обрабатываются быстрее, чем через Babel/ts-loader в старой Webpack-конфигурации.

#### Разделение на чанки

В `vite.config.ts` настроен `manualChunks`, чтобы крупные зависимости не попадали в один общий `index`-bundle:

- `@mui` выносится в отдельный chunk, потому что это самая тяжелая UI-зависимость.
- `react-router-dom` выносится отдельно, чтобы роутинг не смешивался с кодом приложения.
- `react-hook-form` выносится отдельно, потому что используется в формах и не должен увеличивать основной chunk.
- `yup` выносится отдельно, потому что схема валидации нужна не на каждом экране.

Такое разделение браузеру кешировать vendor-код отдельно от кода приложения. Если меняется только бизнес-логика, пользователь не должен заново скачивать тяжелые зависимости вроде MUI.

#### Сравнение с Webpack

Сборка с web-pack в дев моде:

<img src="demo/web-pack-dev.jpg" width="400" alt="Сборка с web-pack в дев моде">

Сборка с web-pack в прод моде:

<img src="demo/webpack-build.jpg" width="400" alt="Сборка с web-pack в прод моде">

Сборка с vite в дев моде:

<img src="demo/vite-dev.jpg" width="400" alt="Сборка с vite в дев моде">

Сборка с swc в дев моде:

<img src="demo/swc-dev.jpg" width="400" alt="Сборка с swc в дев моде">

Сборка с swc в прод моде:

<img src="demo/swc-build.jpg" width="400" alt="Сборка с swc в прод моде">

Карта с vite-bundle-visualizer:

<img src="demo/chunk-cart.jpg" width="400" alt="Карта с vite-bundle-visualizer">

Сборка после мануального разделения на чанки:

<img src="demo/chunk-build.jpg" width="400" alt="Сборка после мануального разделения на чанки">

Vite-сборка лучше подходит для этого проекта, потому что дает более быстрый dev-start, использует SWC/esbuild вместо более тяжелой Webpack-loader цепочки и позволяет явно отделить крупные vendor-зависимости от основного кода приложения. 
После миграции конфигурация стала короче: вместо нескольких файлов Webpack остался один `vite.config.ts`, при этом сохранились aliases, CSS modules, SVG-импорты и production build в `dist`.
