import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import TaxiPage from './pages/TaxiPage'
import TrekkingPage from './pages/TrekkingPage'
import CampingPage from './pages/CampingPage'
import ParaglidingPage from './pages/ParaglidingPage'
import GalleryPage from './pages/GalleryPage'
import PlanTripPage from './pages/PlanTripPage'
import ContactPage from './pages/ContactPage'
import FaqPage from './pages/FaqPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#080D12] text-[#F9EBD1]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/taxi" element={<TaxiPage />} />
            <Route path="/trekking" element={<TrekkingPage />} />
            <Route path="/camping" element={<CampingPage />} />
            <Route path="/paragliding" element={<ParaglidingPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/plan-trip" element={<PlanTripPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  )
}

export default App
