import { useCallback, useState } from 'react'
import { shuffle } from '../utils/random'

function draw(list) {
  const [current, ...rest] = shuffle(list)
  return { current, queue: rest }
}

// Выдаёт случайные элементы списка без повторов, пока список не
// закончится, затем перемешивает заново («мешок без повторов»).
export function useShuffleBag(list) {
  const [{ current }, setState] = useState(() => draw(list))

  const next = useCallback(() => {
    setState((prev) => {
      if (prev.queue.length === 0) {
        return draw(list)
      }
      const [nextItem, ...rest] = prev.queue
      return { current: nextItem, queue: rest }
    })
  }, [list])

  // Для случаев, когда исходный список меняется (например, переключение
  // режима «Частые / Все») и нужно начать «мешок» заново с новым списком.
  const reset = useCallback((nextList = list) => {
    setState(draw(nextList))
  }, [list])

  return { current, next, reset }
}
