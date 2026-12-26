# UI-компоненты

Техническое описание переиспользуемых компонентов из `src/components/`. Каждый компонент — своя папка с `Component.jsx` и `Component.scss` (БЭМ, корневой класс = kebab-case от имени компонента).

Общие SCSS-переменные подключаются как `@use '../../styles/variables' as v` (и `mixins` для `m.tablet-up`).

---

## Icon

`src/components/Icon/Icon.jsx`

Рендерит одну из предустановленных SVG-иконок. Источник правды для набора иконок — объект `PATHS` внутри файла; большинство иконок — обводка (`stroke`, viewBox `0 0 24 24`), две иконки (`letters`, `startEnd`) — текстовые глифы внутри того же viewBox.

| Проп | Тип | По умолчанию | Описание |
|---|---|---|---|
| `name` | `string` | — | Ключ иконки: `person`, `letters`, `shuffle`, `close`, `startEnd`, `emotion`, `personalityObject` |
| `className` | `string` | — | Дополнительный класс (например, для цвета через `color`) |
| `size` | `'sm' \| 'lg'` | `'sm'` | Размер задаётся классами `icon--sm` (24px) / `icon--lg` (80px, 96px от `tablet-up`) в `Icon.scss` |

Новая иконка добавляется одной записью в `PATHS` — остальной код трогать не нужно. Цвет — через `currentColor`, наследуется от родителя (задаётся через `className`, не через проп).

---

## Button

`src/components/Button/Button.jsx`

Прямоугольная кнопка с текстом (не иконкой) — для действий вроде переключателей режимов.

| Проп | Тип | По умолчанию | Описание |
|---|---|---|---|
| `children` | `ReactNode` | — | Текст кнопки |
| `onClick` | `function` | — | Обработчик клика |
| `variant` | `'primary' \| 'secondary'` | `'secondary'` | `primary` — заливка акцентным цветом, `secondary` — белый фон с рамкой |
| `type` | `'button' \| 'submit'` | `'button'` | HTML-атрибут `type` |

Используется, например, для переключателя «Частые / Все» в `LettersPage` и `StartEndPage` (активный режим — `primary`, неактивный — `secondary`).

---

## IconButton

`src/components/IconButton/IconButton.jsx`

Круглая кнопка с одной иконкой (без текста). Внутри использует `Icon` с `size="sm"` — это зашито в компоненте, снаружи не настраивается.

| Проп | Тип | По умолчанию | Описание |
|---|---|---|---|
| `icon` | `string` | — | Имя иконки (см. `Icon`) |
| `onClick` | `function` | — | Обработчик клика |
| `ariaLabel` | `string` | — | `aria-label` кнопки (иконка — `aria-hidden`, подпись для скринридеров обязательна) |
| `variant` | `'default' \| 'accent' \| 'muted'` | `'default'` | `accent` — заливка акцентным цветом (действие «обновить»), `muted` — приглушённый цвет текста (действие «выйти») |

Стандартная пара на экранах-генераторах: `<IconButton icon="shuffle" variant="accent" .../>` + `<IconButton icon="close" variant="muted" .../>`.

---

## ContentCard

`src/components/ContentCard/ContentCard.jsx`

Белая карточка фиксированного размера для результата генерации (личность, буква, пара и т.д.). Размер не зависит от содержимого: ограничен `$card-min-width/$card-max-width` и `$card-min-height/$card-max-height` (см. `styles/_variables.scss`), по высоте использует `clamp()` от высоты экрана. Длинный текст переносится по словам, при нехватке места — обрезаются только настройки шрифта через `clamp()` (пропорционально ширине экрана), сама карточка не растёт.

| Проп | Тип | По умолчанию | Описание |
|---|---|---|---|
| `children` | `ReactNode` | — | Содержимое карточки — строка или несколько элементов (например, две строки + разделитель) |
| `textVariant` | `'default' \| 'display' \| 'pair'` | `'default'` | Размер текста: `default` — обычный текст (имя, эмоция), `display` — один крупный символ (буква), `pair` — пара коротких значений (буквы «начало — конец») |

Новый размер текста добавляется модификатором `content-card__text--<variant>` в `ContentCard.scss`.

---

## BlockCard

`src/components/BlockCard/BlockCard.jsx`

Плитка блока на экранах «Идеи» / «Упражнения»: иконка + подпись. Сам по себе не кликабельный — оборачивается в `<Link>` снаружи.

| Проп | Тип | По умолчанию | Описание |
|---|---|---|---|
| `title` | `string` | — | Подпись под иконкой |
| `icon` | `string` | `'person'` | Имя иконки (см. `Icon`), рендерится с `size="lg"` |

```jsx
<Link to="/emotions">
  <BlockCard title="Эмоции" icon="emotion" />
</Link>
```

---

## TopBar

`src/components/TopBar/TopBar.jsx`

Без пропсов. Верхняя панель с названием приложения и навигацией по разделам (`NavLink` на `/ideas` и `/exercises`, список пунктов — константа `NAV_ITEMS` внутри файла). Используется только в `Layout`, самостоятельно на экранах-генераторах не отображается.
