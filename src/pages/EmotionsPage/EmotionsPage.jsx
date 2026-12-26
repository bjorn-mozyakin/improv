import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import ContentCard from '../../components/ContentCard/ContentCard'
import GeneratorControls from '../../components/GeneratorControls/GeneratorControls'
import { useShuffleBag } from '../../hooks/useShuffleBag'
import { EMOTIONS } from '../../data/emotions'
import './EmotionsPage.scss'

function EmotionsPage() {
  const navigate = useNavigate()
  const { current, next } = useShuffleBag(EMOTIONS)

  const handleExit = useCallback(() => {
    navigate('/ideas')
  }, [navigate])

  return (
    <main className="emotions">
      <ContentCard>{current}</ContentCard>
      <GeneratorControls onNext={next} onExit={handleExit} nextLabel="Следующая" />
    </main>
  )
}

export default EmotionsPage
