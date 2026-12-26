import { Link } from 'react-router-dom'
import BlockCard from '../../components/BlockCard/BlockCard'
import './ExercisesPage.scss'

function ExercisesPage() {
  return (
    <main className="exercises">
      <div className="exercises__grid">
        <Link to="/start-end" className="exercises__grid-item">
          <BlockCard title="Начало-конец" icon="startEnd" />
        </Link>
        <Link to="/personality-object" className="exercises__grid-item">
          <BlockCard title="Личность и предмет" icon="personalityObject" />
        </Link>
      </div>
    </main>
  )
}

export default ExercisesPage
