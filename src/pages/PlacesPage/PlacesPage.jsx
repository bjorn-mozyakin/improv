import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ContentCard from '../../components/ContentCard/ContentCard'
import IconButton from '../../components/IconButton/IconButton'
import { PLACES } from '../../data/places'
import './PlacesPage.scss'

function shuffle(list) {
  const result = [...list]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function drawFirst() {
  const [current, ...rest] = shuffle(PLACES)
  return { current, queue: rest }
}

function PlacesPage() {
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
    <main className="places">
      <ContentCard>{current}</ContentCard>
      <div className="places__controls">
        <IconButton icon="shuffle" variant="accent" ariaLabel="Следующее" onClick={handleNext} />
        <IconButton icon="close" variant="muted" ariaLabel="Выйти" onClick={handleExit} />
      </div>
    </main>
  )
}

export default PlacesPage
