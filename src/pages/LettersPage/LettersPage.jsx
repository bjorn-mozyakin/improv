import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ContentCard from '../../components/ContentCard/ContentCard'
import GeneratorControls from '../../components/GeneratorControls/GeneratorControls'
import ModeToggle from '../../components/ModeToggle/ModeToggle'
import { ALL_START_LETTERS, FREQUENT_START_LETTERS } from '../../data/letters'
import './LettersPage.scss'

const MODE_OPTIONS = [
  { value: 'frequent', label: 'Частые' },
  { value: 'all', label: 'Все' },
]

function shuffle(list) {
  const result = [...list]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function drawFirst(pool) {
  const [current, ...rest] = shuffle(pool)
  return { current, queue: rest }
}

function LettersPage() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('frequent')
  const pool = mode === 'all' ? ALL_START_LETTERS : FREQUENT_START_LETTERS
  const [{ current }, setState] = useState(() => drawFirst(pool))

  const handleModeChange = useCallback(
    (nextMode) => {
      if (nextMode === mode) return
      setMode(nextMode)
      setState(drawFirst(nextMode === 'all' ? ALL_START_LETTERS : FREQUENT_START_LETTERS))
    },
    [mode],
  )

  const handleNext = useCallback(() => {
    setState((prev) => {
      if (prev.queue.length === 0) {
        return drawFirst(pool)
      }
      const [next, ...rest] = prev.queue
      return { current: next, queue: rest }
    })
  }, [pool])

  const handleExit = useCallback(() => {
    navigate('/ideas')
  }, [navigate])

  return (
    <main className="letters">
      <ModeToggle options={MODE_OPTIONS} value={mode} onChange={handleModeChange} />
      <ContentCard textVariant="display">{current}</ContentCard>
      <GeneratorControls onNext={handleNext} onExit={handleExit} nextLabel="Следующая" />
    </main>
  )
}

export default LettersPage
