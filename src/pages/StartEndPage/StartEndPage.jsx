import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button/Button'
import ContentCard from '../../components/ContentCard/ContentCard'
import IconButton from '../../components/IconButton/IconButton'
import {
  ALL_END_LETTERS,
  ALL_START_LETTERS,
  EXCLUDED_PAIRS,
  FREQUENT_END_LETTERS,
  FREQUENT_START_LETTERS,
} from '../../data/letters'
import './StartEndPage.scss'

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
      <div className="start-end__toggle">
        <Button
          variant={mode === 'frequent' ? 'primary' : 'secondary'}
          onClick={() => handleModeChange('frequent')}
        >
          Частые
        </Button>
        <Button variant={mode === 'all' ? 'primary' : 'secondary'} onClick={() => handleModeChange('all')}>
          Все
        </Button>
      </div>

      <ContentCard textVariant="pair">{`${pair.start} – ${pair.end}`}</ContentCard>

      <div className="start-end__controls">
        <IconButton icon="shuffle" variant="accent" ariaLabel="Обновить" onClick={handleNext} />
        <IconButton icon="close" variant="muted" ariaLabel="Выйти" onClick={handleExit} />
      </div>
    </main>
  )
}

export default StartEndPage
