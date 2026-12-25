import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ContentCard from '../../components/ContentCard/ContentCard'
import IconButton from '../../components/IconButton/IconButton'
import { END_LETTERS, START_LETTERS } from '../../data/startEndLetters'
import './StartEndPage.scss'

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)]
}

function drawPair() {
  return { start: pickRandom(START_LETTERS), end: pickRandom(END_LETTERS) }
}

function StartEndPage() {
  const navigate = useNavigate()
  const [pair, setPair] = useState(drawPair)

  const handleNext = useCallback(() => {
    setPair(drawPair())
  }, [])

  const handleExit = useCallback(() => {
    navigate('/exercises')
  }, [navigate])

  return (
    <main className="start-end">
      <ContentCard textVariant="pair">{`${pair.start} – ${pair.end}`}</ContentCard>
      <div className="start-end__controls">
        <IconButton icon="shuffle" variant="accent" ariaLabel="Обновить" onClick={handleNext} />
        <IconButton icon="close" variant="muted" ariaLabel="Выйти" onClick={handleExit} />
      </div>
    </main>
  )
}

export default StartEndPage
