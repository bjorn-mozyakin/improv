import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './layouts/Layout/Layout'
import IdeasPage from './pages/IdeasPage/IdeasPage'
import ExercisesPage from './pages/ExercisesPage/ExercisesPage'
import PersonalitiesPage from './pages/PersonalitiesPage/PersonalitiesPage'
import LettersPage from './pages/LettersPage/LettersPage'
import EmotionsPage from './pages/EmotionsPage/EmotionsPage'
import PlacesPage from './pages/PlacesPage/PlacesPage'
import ProfessionsPage from './pages/ProfessionsPage/ProfessionsPage'
import StartEndPage from './pages/StartEndPage/StartEndPage'
import PersonalityObjectPage from './pages/PersonalityObjectPage/PersonalityObjectPage'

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
      <Route path="/places" element={<PlacesPage />} />
      <Route path="/professions" element={<ProfessionsPage />} />
      <Route path="/start-end" element={<StartEndPage />} />
      <Route path="/personality-object" element={<PersonalityObjectPage />} />
    </Routes>
  )
}

export default App
