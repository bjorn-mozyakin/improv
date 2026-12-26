import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ContentCard from '../../components/ContentCard/ContentCard'
import GeneratorControls from '../../components/GeneratorControls/GeneratorControls'
import ModeToggle from '../../components/ModeToggle/ModeToggle'
import {
  ALL_END_LETTERS,
  ALL_START_LETTERS,
  EXCLUDED_PAIRS,
  FREQUENT_END_LETTERS,
  FREQUENT_START_LETTERS,
} from '../../data/letters'
import './StartEndPage.scss'

const MODE_OPTIONS = [
  { value: 'frequent', label: 'Частые' },
  { value: 'all', label: 'Все' },
]

const EXCLUDED_SET = new Set(EXCLUDED_PAIRS)

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)]
}

function drawPair(startLetters, endLetters) {
  let start
  let end
  do {
    start = pickRandom(startLetters)
    end = pickRandom(endLetters)
  } while (EXCLUDED_SET.has(start + end))
  return { start, end }
}

function StartEndPage() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('frequent')
  const startLetters = mode === 'all' ? ALL_START_LETTERS : FREQUENT_START_LETTERS
  const endLetters = mode === 'all' ? ALL_END_LETTERS : FREQUENT_END_LETTERS
  const [pair, setPair] = useState(() => drawPair(startLetters, endLetters))

  const handleModeChange = useCallback(
    (nextMode) => {
      if (nextMode === mode) return
      setMode(nextMode)
      setPair(
        drawPair(
          nextMode === 'all' ? ALL_START_LETTERS : FREQUENT_START_LETTERS,
          nextMode === 'all' ? ALL_END_LETTERS : FREQUENT_END_LETTERS,
        ),
      )
    },
    [mode],
  )

  const handleNext = useCallback(() => {
    setPair(drawPair(startLetters, endLetters))
  }, [startLetters, endLetters])

  const handleExit = useCallback(() => {
    navigate('/exercises')
  }, [navigate])

  return (
    <main className="start-end">
      <ModeToggle options={MODE_OPTIONS} value={mode} onChange={handleModeChange} />
      <ContentCard textVariant="pair">{`${pair.start} – ${pair.end}`}</ContentCard>
      <GeneratorControls onNext={handleNext} onExit={handleExit} />
    </main>
  )
}

export default StartEndPage
