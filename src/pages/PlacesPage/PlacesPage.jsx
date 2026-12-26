import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import ContentCard from '../../components/ContentCard/ContentCard'
import GeneratorControls from '../../components/GeneratorControls/GeneratorControls'
import { useShuffleBag } from '../../hooks/useShuffleBag'
import { PLACES } from '../../data/places'
import './PlacesPage.scss'

function PlacesPage() {
  const navigate = useNavigate()
  const { current, next } = useShuffleBag(PLACES)

  const handleExit = useCallback(() => {
    navigate('/ideas')
  }, [navigate])

  return (
    <main className="places">
      <ContentCard>{current}</ContentCard>
      <GeneratorControls onNext={next} onExit={handleExit} nextLabel="Следующее" />
    </main>
  )
}

export default PlacesPage
