import { NavLink } from 'react-router-dom'
import './TopBar.scss'

const NAV_ITEMS = [
  { to: '/ideas', label: 'Идеи' },
  { to: '/exercises', label: 'Упражнения' },
]

function TopBar() {
  return (
    <header className="top-bar">
      <span className="top-bar__brand">Импровизация</span>
      <nav className="top-bar__nav">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `top-bar__link${isActive ? ' top-bar__link--active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default TopBar
