import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button/Button'
import ContentCard from '../../components/ContentCard/ContentCard'
import IconButton from '../../components/IconButton/IconButton'
import { PROFESSIONS } from '../../data/professions'
import { QUALIFIERS } from '../../data/qualifiers'
import './ProfessionsPage.scss'

function shuffle(list) {
  const result = [...list]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)]
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

function composeComplex() {
  const profession = pickRandom(PROFESSIONS)
  const qualifier = pickRandom(QUALIFIERS)
  return qualifier.type === 'prefix'
    ? capitalize(`${qualifier.text} ${profession.toLowerCase()}`)
    : `${profession}, ${qualifier.text}`
}

function drawFirstSimple() {
  const [first, ...rest] = shuffle(PROFESSIONS)
  return { current: first, queue: rest }
}

function ProfessionsPage() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('simple')
  const [{ current }, setState] = useState(drawFirstSimple)

  const handleModeChange = useCallback(
    (nextMode) => {
      if (nextMode === mode) return
      setMode(nextMode)
      setState(nextMode === 'simple' ? drawFirstSimple() : { current: composeComplex(), queue: [] })
    },
    [mode],
  )

  const handleNext = useCallback(() => {
    if (mode === 'complex') {
      setState({ current: composeComplex(), queue: [] })
      return
    }
    setState((prev) => {
      if (prev.queue.length === 0) {
        return drawFirstSimple()
      }
      const [next, ...rest] = prev.queue
      return { current: next, queue: rest }
    })
  }, [mode])

  const handleExit = useCallback(() => {
    navigate('/ideas')
  }, [navigate])

  return (
    <main className="professions">
      <div className="professions__toggle">
        <Button
          variant={mode === 'simple' ? 'primary' : 'secondary'}
          onClick={() => handleModeChange('simple')}
        >
          Простые
        </Button>
        <Button
          variant={mode === 'complex' ? 'primary' : 'secondary'}
          onClick={() => handleModeChange('complex')}
        >
          Сложные
        </Button>
      </div>

      <ContentCard>{current}</ContentCard>

      <div className="professions__controls">
        <IconButton icon="shuffle" variant="accent" ariaLabel="Следующая" onClick={handleNext} />
        <IconButton icon="close" variant="muted" ariaLabel="Выйти" onClick={handleExit} />
      </div>
    </main>
  )
}

export default ProfessionsPage
