import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage/HomePage'
import PersonalitiesPage from './pages/PersonalitiesPage/PersonalitiesPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/personalities" element={<PersonalitiesPage />} />
    </Routes>
  )
}

export default App
