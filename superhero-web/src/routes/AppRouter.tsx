import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import HeroDetailsPage from '../pages/HeroDetailsPage'
import HeroCreatePage from '../pages/HeroCreatePage'
import HeroEditPage from '../pages/HeroEditPage'

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/hero/new" element={<HeroCreatePage />} />
      <Route path="/hero/:id" element={<HeroDetailsPage />} />
      <Route path="/hero/:id/edit" element={<HeroEditPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRouter

