import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ContentCard from '../../components/ContentCard/ContentCard'
import IconButton from '../../components/IconButton/IconButton'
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
    navigate('/ideas')
  }, [navigate])

  return (
    <main className="personalities">
      <ContentCard>{current}</ContentCard>
      <div className="personalities__controls">
        <IconButton icon="shuffle" variant="accent" ariaLabel="Следующий" onClick={handleNext} />
        <IconButton icon="close" variant="muted" ariaLabel="Выйти" onClick={handleExit} />
      </div>
    </main>
  )
}

export default PersonalitiesPage
