import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage/HomePage'
import PersonalitiesPage from './pages/PersonalitiesPage/PersonalitiesPage'
import LettersPage from './pages/LettersPage/LettersPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/personalities" element={<PersonalitiesPage />} />
      <Route path="/letters" element={<LettersPage />} />
    </Routes>
  )
}

export default App
