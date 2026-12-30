import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/layout/Header'
import AdminPage from './pages/AdminPage'
import AdminLoginPage from './pages/AdminLoginPage'
import BookingPage from './pages/BookingPage'
import ContactPage from './pages/ContactPage'
import GalleryPage from './pages/GalleryPage'
import Home from './pages/Home'
import NewOrderPage from './pages/NewOrderPage'
import ServicesPage from './pages/ServicesPage'
import './App.css'

function AppContent() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('vsc-admin-user')) || null
    } catch {
      return null
    }
  })

  useEffect(() => {
    localStorage.removeItem('vsc-token')
    localStorage.removeItem('vsc-user')
  }, [])

  function signOut() {
    localStorage.removeItem('vsc-admin-token')
    localStorage.removeItem('vsc-admin-user')
    localStorage.removeItem('vsc-token')
    localStorage.removeItem('vsc-user')
    setUser(null)
  }

  return (
    <>
      <Header onSignOut={signOut} user={user} />
      <Routes>
        <Route element={<Home />} path="/" />
        <Route element={<ServicesPage />} path="/services" />
        <Route element={<GalleryPage />} path="/gallery" />
        <Route element={<ContactPage />} path="/contact" />
        <Route element={<BookingPage />} path="/book" />
        <Route element={<NewOrderPage />} path="/order" />
        <Route element={<AdminLoginPage onAuth={setUser} />} path="/admin/login" />
        <Route element={<AdminPage user={user} />} path="/admin" />
        <Route element={<Home />} path="*" />
      </Routes>
    </>
  )
}

function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>
}

export default App
