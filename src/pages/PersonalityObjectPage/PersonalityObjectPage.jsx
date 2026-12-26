import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import ContentCard from '../../components/ContentCard/ContentCard'
import GeneratorControls from '../../components/GeneratorControls/GeneratorControls'
import { useRandomValue } from '../../hooks/useRandomValue'
import { OBJECTS } from '../../data/objects'
import { PERSONALITIES } from '../../data/personalities'
import { pickRandom } from '../../utils/random'
import './PersonalityObjectPage.scss'

function drawPair() {
  return { personality: pickRandom(PERSONALITIES), object: pickRandom(OBJECTS) }
}

function PersonalityObjectPage() {
  const navigate = useNavigate()
  const { current: pair, next: handleNext } = useRandomValue(drawPair)

  const handleExit = useCallback(() => {
    navigate('/exercises')
  }, [navigate])

  return (
    <main className="personality-object">
      <ContentCard>
        <span className="personality-object__item">{pair.personality}</span>
        <span className="personality-object__plus">+</span>
        <span className="personality-object__item">{pair.object}</span>
      </ContentCard>
      <GeneratorControls onNext={handleNext} onExit={handleExit} />
    </main>
  )
}

export default PersonalityObjectPage
