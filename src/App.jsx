import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './layouts/Layout/Layout'
import IdeasPage from './pages/IdeasPage/IdeasPage'
import ExercisesPage from './pages/ExercisesPage/ExercisesPage'
import PersonalitiesPage from './pages/PersonalitiesPage/PersonalitiesPage'
import LettersPage from './pages/LettersPage/LettersPage'
import EmotionsPage from './pages/EmotionsPage/EmotionsPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/ideas" replace />} />
        <Route path="/ideas" element={<IdeasPage />} />
        <Route path="/exercises" element={<ExercisesPage />} />
      </Route>
      <Route path="/personalities" element={<PersonalitiesPage />} />
      <Route path="/letters" element={<LettersPage />} />
      <Route path="/emotions" element={<EmotionsPage />} />
    </Routes>
  )
}

export default App
