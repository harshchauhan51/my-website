import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import LeadPopup from './components/LeadPopup'
import Home from './pages/Home'
import Programs from './pages/Programs'
import Membership from './pages/Membership'
import Transformations from './pages/Transformations'
import Contact from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function AppInner() {
  const [popupOpen, setPopupOpen] = useState(false)

  return (
    <>
      <ScrollToTop />
      <Header onPopupOpen={() => setPopupOpen(true)} />
      <main style={{ paddingTop: 'var(--header-h)' }}>
        <Routes>
          <Route path="/"                element={<Home onPopupOpen={() => setPopupOpen(true)} />} />
          <Route path="/programs"        element={<Programs onPopupOpen={() => setPopupOpen(true)} />} />
          <Route path="/membership"      element={<Membership onPopupOpen={() => setPopupOpen(true)} />} />
          <Route path="/transformations" element={<Transformations onPopupOpen={() => setPopupOpen(true)} />} />
          <Route path="/contact"         element={<Contact onPopupOpen={() => setPopupOpen(true)} />} />
        </Routes>
      </main>
      <Footer />
      <LeadPopup isOpen={popupOpen} onClose={() => setPopupOpen(false)} />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}
