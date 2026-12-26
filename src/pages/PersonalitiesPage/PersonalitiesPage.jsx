import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import ContentCard from '../../components/ContentCard/ContentCard'
import GeneratorControls from '../../components/GeneratorControls/GeneratorControls'
import { useShuffleBag } from '../../hooks/useShuffleBag'
import { PERSONALITIES } from '../../data/personalities'
import './PersonalitiesPage.scss'

function PersonalitiesPage() {
  const navigate = useNavigate()
  const { current, next } = useShuffleBag(PERSONALITIES)

  const handleExit = useCallback(() => {
    navigate('/ideas')
  }, [navigate])

  return (
    <main className="personalities">
      <ContentCard>{current}</ContentCard>
      <GeneratorControls onNext={next} onExit={handleExit} nextLabel="Следующий" />
    </main>
  )
}

export default PersonalitiesPage
