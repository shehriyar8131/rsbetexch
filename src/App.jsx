import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Loader        from './components/Loader'
import InstallBanner from './components/InstallBanner'
import LoginPage     from './pages/Login/LoginPage'
import NotFoundPage  from './pages/NotFound/NotFoundPage'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2500)
    return () => clearTimeout(t)
  }, [])

  return (
    <BrowserRouter>
      <InstallBanner />
      {loading && <Loader />}
      <Routes>
        <Route path="/user/login" element={<LoginPage />} />
        <Route path="/"           element={<Navigate to="/user/login" replace />} />
        <Route path="*"           element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
