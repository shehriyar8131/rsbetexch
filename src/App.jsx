import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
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
      {/* Global toast container */}
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 5000,
          style: {
            background: '#0d0120',
            color: '#fff',
            border: '1px solid rgba(212,175,55,0.45)',
            borderRadius: '12px',
            fontFamily: 'Poppins, sans-serif',
            fontSize: '13px',
            padding: '14px 18px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 0 20px rgba(212,175,55,0.15)',
          },
          success: {
            iconTheme: { primary: '#D4AF37', secondary: '#0d0120' },
          },
          error: {
            iconTheme: { primary: '#ff6b6b', secondary: '#0d0120' },
          },
        }}
      />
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
