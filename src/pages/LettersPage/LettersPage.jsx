import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ContentCard from '../../components/ContentCard/ContentCard'
import GeneratorControls from '../../components/GeneratorControls/GeneratorControls'
import ModeToggle from '../../components/ModeToggle/ModeToggle'
import { useShuffleBag } from '../../hooks/useShuffleBag'
import { ALL_START_LETTERS, FREQUENT_START_LETTERS } from '../../data/letters'
import './LettersPage.scss'

const MODE_OPTIONS = [
  { value: 'frequent', label: 'Частые' },
  { value: 'all', label: 'Все' },
]

function LettersPage() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('frequent')
  const pool = mode === 'all' ? ALL_START_LETTERS : FREQUENT_START_LETTERS
  const { current, next, reset } = useShuffleBag(pool)

  const handleModeChange = useCallback(
    (nextMode) => {
      if (nextMode === mode) return
      setMode(nextMode)
      reset(nextMode === 'all' ? ALL_START_LETTERS : FREQUENT_START_LETTERS)
    },
    [mode, reset],
  )

  const handleExit = useCallback(() => {
    navigate('/ideas')
  }, [navigate])

  return (
    <main className="letters">
      <ModeToggle options={MODE_OPTIONS} value={mode} onChange={handleModeChange} />
      <ContentCard textVariant="display">{current}</ContentCard>
      <GeneratorControls onNext={next} onExit={handleExit} nextLabel="Следующая" />
    </main>
  )
}

export default LettersPage
