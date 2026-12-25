import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PERSONALITIES } from '../../data/personalities'
import './PersonalitiesPage.scss'

function shuffle(list) {
  const result = [...list]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function drawFirst() {
  const [current, ...rest] = shuffle(PERSONALITIES)
  return { current, queue: rest }
}

function PersonalitiesPage() {
  const navigate = useNavigate()
  const [{ current }, setState] = useState(drawFirst)

  const handleNext = useCallback(() => {
    setState((prev) => {
      if (prev.queue.length === 0) {
        return drawFirst()
      }
      const [next, ...rest] = prev.queue
      return { current: next, queue: rest }
    })
  }, [])

  const handleExit = useCallback(() => {
    navigate('/')
  }, [navigate])

  return (
    <main className="personalities">
      <div className="personalities__card">
        <p className="personalities__name">{current}</p>
      </div>
      <div className="personalities__controls">
        <button
          type="button"
          className="personalities__button personalities__button--next"
          onClick={handleNext}
          aria-label="Следующий"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="23 4 23 10 17 10" />
            <polyline points="1 20 1 14 7 14" />
            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
          </svg>
        </button>
        <button
          type="button"
          className="personalities__button personalities__button--exit"
          onClick={handleExit}
          aria-label="Выйти"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </main>
  )
}

export default PersonalitiesPage
