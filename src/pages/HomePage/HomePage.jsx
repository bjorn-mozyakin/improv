import { Link } from 'react-router-dom'
import BlockCard from '../../components/BlockCard/BlockCard'
import './HomePage.scss'

function HomePage() {
  return (
    <main className="home">
      <h1 className="home__title">Импровизация</h1>
      <div className="home__grid">
        <Link to="/personalities" className="home__grid-item">
          <BlockCard title="Личности" icon="person" />
        </Link>
        <Link to="/letters" className="home__grid-item">
          <BlockCard title="Буквы" icon="letters" />
        </Link>
        <Link to="/emotions" className="home__grid-item">
          <BlockCard title="Эмоции" icon="emotion" />
        </Link>
      </div>
    </main>
  )
}

export default HomePage
