import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ContentCard from '../../components/ContentCard/ContentCard'
import IconButton from '../../components/IconButton/IconButton'
import { OBJECTS } from '../../data/objects'
import { PERSONALITIES } from '../../data/personalities'
import './PersonalityObjectPage.scss'

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)]
}

function drawPair() {
  return { personality: pickRandom(PERSONALITIES), object: pickRandom(OBJECTS) }
}

function PersonalityObjectPage() {
  const navigate = useNavigate()
  const [pair, setPair] = useState(drawPair)

  const handleNext = useCallback(() => {
    setPair(drawPair())
  }, [])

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
      <div className="personality-object__controls">
        <IconButton icon="shuffle" variant="accent" ariaLabel="Обновить" onClick={handleNext} />
        <IconButton icon="close" variant="muted" ariaLabel="Выйти" onClick={handleExit} />
      </div>
    </main>
  )
}

export default PersonalityObjectPage
