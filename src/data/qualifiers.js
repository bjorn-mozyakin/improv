// Уточнения усложняют персонажа: «просто врач» → «опытный врач».
//
// type:
//  - 'prefix' — ставится перед профессией без запятой («опытный врач»)
//  - 'suffix' — добавляется после профессии через запятую
//    («врач, который скоро выходит на пенсию»)

// Опыт и стаж
const EXPERIENCE = [
  { type: 'prefix', text: 'бывший' },
  { type: 'suffix', text: 'мечтающий сменить профессию' },
  { type: 'prefix', text: 'начинающий' },
  { type: 'prefix', text: 'опытный' },
  { type: 'suffix', text: 'случайно попавший в профессию' },
  { type: 'suffix', text: 'со стажем более 40 лет' },
]

// Известность и репутация
const REPUTATION = [
  { type: 'prefix', text: 'знаменитый на весь город' },
  { type: 'prefix', text: 'лучший в своём деле' },
  { type: 'prefix', text: 'неизвестный' },
  { type: 'prefix', text: 'нелегальный' },
  { type: 'prefix', text: 'непризнанный гениальный' },
  { type: 'prefix', text: 'скандально известный' },
  { type: 'prefix', text: 'худший в своём деле' },
]

// Момент в карьере
const CAREER_MOMENT = [
  { type: 'suffix', text: 'в первый рабочий день' },
  { type: 'suffix', text: 'вышедший из долгого отпуска' },
  { type: 'suffix', text: 'замещающий заболевшего коллегу' },
  { type: 'suffix', text: 'которому скоро на пенсию' },
  { type: 'suffix', text: 'работающий третьи сутки без сна' },
  { type: 'suffix', text: 'только что получивший повышение' },
  { type: 'suffix', text: 'уволенный сегодня утром' },
]

// Эмоциональное состояние
const EMOTIONAL_STATE = [
  { type: 'prefix', text: 'влюблённый' },
  { type: 'suffix', text: 'в отличном настроении' },
  { type: 'suffix', text: 'нервничающий перед важной встречей' },
  { type: 'prefix', text: 'одержимый своей работой' },
  { type: 'suffix', text: 'переживающий кризис среднего возраста' },
  { type: 'prefix', text: 'равнодушный ко всему происходящему' },
  { type: 'prefix', text: 'уставший от всего' },
]

// Личные обстоятельства
const PERSONAL_CIRCUMSTANCES = [
  { type: 'suffix', text: 'воспитывающий троих детей один' },
  { type: 'prefix', text: 'втайне влюблённый в коллегу' },
  { type: 'suffix', text: 'выигравший вчера в лотерею' },
  { type: 'suffix', text: 'живущий с мамой' },
  { type: 'suffix', text: 'переехавший из другого города неделю назад' },
  { type: 'suffix', text: 'скрывающий ужасную тайну' },
]

// Неожиданный поворот
const UNEXPECTED_TWIST = [
  { type: 'suffix', text: 'в прошлом — звезда шоу-бизнеса' },
  { type: 'suffix', text: 'оказавшийся самозванцем' },
  { type: 'suffix', text: 'работающий под прикрытием' },
  { type: 'suffix', text: 'тайно мечтающий стать кем-то другим' },
]

export const QUALIFIERS = [
  ...EXPERIENCE,
  ...REPUTATION,
  ...CAREER_MOMENT,
  ...EMOTIONAL_STATE,
  ...PERSONAL_CIRCUMSTANCES,
  ...UNEXPECTED_TWIST,
]
