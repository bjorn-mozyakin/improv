import { useCallback, useState } from 'react'

// Хранит одно случайное значение и умеет перегенерировать его заново.
// В отличие от useShuffleBag, здесь нет «мешка без повторов» — подходит,
// когда вариантов очень много (например, комбинации пар) и повтор
// на соседних генерациях практически не встретится и не будет заметен.
export function useRandomValue(generate) {
  const [current, setCurrent] = useState(generate)

  const next = useCallback(() => {
    setCurrent(generate())
  }, [generate])

  // Для случаев, когда нужно перегенерировать с другой функцией
  // (например, после переключения режима).
  const reset = useCallback(
    (nextGenerate = generate) => {
      setCurrent(nextGenerate())
    },
    [generate],
  )

  return { current, next, reset }
}
