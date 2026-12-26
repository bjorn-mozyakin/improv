import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ContentCard from '../../components/ContentCard/ContentCard'
import GeneratorControls from '../../components/GeneratorControls/GeneratorControls'
import { EMOTIONS } from '../../data/emotions'
import './EmotionsPage.scss'

function shuffle(list) {
  const result = [...list]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function drawFirst() {
  const [current, ...rest] = shuffle(EMOTIONS)
  return { current, queue: rest }
}

function EmotionsPage() {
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
    <main className="emotions">
      <ContentCard>{current}</ContentCard>
      <GeneratorControls onNext={handleNext} onExit={handleExit} nextLabel="Следующая" />
    </main>
  )
}

export default EmotionsPage
