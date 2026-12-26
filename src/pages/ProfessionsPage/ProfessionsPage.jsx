import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ContentCard from '../../components/ContentCard/ContentCard'
import GeneratorControls from '../../components/GeneratorControls/GeneratorControls'
import ModeToggle from '../../components/ModeToggle/ModeToggle'
import { useRandomValue } from '../../hooks/useRandomValue'
import { useShuffleBag } from '../../hooks/useShuffleBag'
import { PROFESSIONS } from '../../data/professions'
import { QUALIFIERS } from '../../data/qualifiers'
import { pickRandom } from '../../utils/random'
import './ProfessionsPage.scss'

const MODE_OPTIONS = [
  { value: 'simple', label: 'Простые' },
  { value: 'complex', label: 'Сложные' },
]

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

function ProfessionsPage() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('simple')
  const { current: simpleCurrent, next: simpleNext, reset: resetSimple } = useShuffleBag(PROFESSIONS)
  const { current: complexCurrent, next: complexNext, reset: resetComplex } = useRandomValue(composeComplex)

  const current = mode === 'simple' ? simpleCurrent : complexCurrent

  const handleModeChange = useCallback(
    (nextMode) => {
      if (nextMode === mode) return
      setMode(nextMode)
      if (nextMode === 'complex') {
        resetComplex()
      } else {
        resetSimple()
      }
    },
    [mode, resetSimple, resetComplex],
  )

  const handleNext = mode === 'complex' ? complexNext : simpleNext

  const handleExit = useCallback(() => {
    navigate('/ideas')
  }, [navigate])

  return (
    <main className="professions">
      <ModeToggle options={MODE_OPTIONS} value={mode} onChange={handleModeChange} />
      <ContentCard>{current}</ContentCard>
      <GeneratorControls onNext={handleNext} onExit={handleExit} nextLabel="Следующая" />
    </main>
  )
}

export default ProfessionsPage
