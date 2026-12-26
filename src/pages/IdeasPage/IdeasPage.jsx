import { Link } from 'react-router-dom'
import BlockCard from '../../components/BlockCard/BlockCard'
import './IdeasPage.scss'

function IdeasPage() {
  return (
    <main className="ideas">
      <div className="ideas__grid">
        <Link to="/personalities" className="ideas__grid-item">
          <BlockCard title="Личности" icon="person" />
        </Link>
        <Link to="/letters" className="ideas__grid-item">
          <BlockCard title="Буквы" icon="letters" />
        </Link>
        <Link to="/emotions" className="ideas__grid-item">
          <BlockCard title="Эмоции" icon="emotion" />
        </Link>
        <Link to="/places" className="ideas__grid-item">
          <BlockCard title="Места" icon="place" />
        </Link>
        <Link to="/professions" className="ideas__grid-item">
          <BlockCard title="Профессии" icon="profession" />
        </Link>
      </div>
    </main>
  )
}

export default IdeasPage
