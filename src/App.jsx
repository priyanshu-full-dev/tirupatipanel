import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import {
  ContactModal,
  FloatingActionButtons,
  ScrollProgressGlow,
} from './components/FloatingWidgets.jsx'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Terms from './pages/Terms.jsx'

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [contactSubject, setContactSubject] = useState(null)

  return (
    <div className="min-h-screen bg-[#040508] text-white relative">
      <ScrollProgressGlow />
      <Navbar
        onOpenContact={(subject) => setContactSubject(subject)}
        onSelectCategory={setSelectedCategory}
      />

      <Routes>
        <Route
          index
          element={
            <Home
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onOpenContact={(subject) => setContactSubject(subject)}
            />
          }
        />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer
        onOpenContact={(subject) => setContactSubject(subject)}
        onSelectCategory={setSelectedCategory}
      />

      <FloatingActionButtons />
      <ContactModal subject={contactSubject} onClose={() => setContactSubject(null)} />
    </div>
  )
}
