import './App.css'
import NavBar from './components/NavBar'
import Footer from './components/footer'
import FloatingContact from './components/floating-contact'
import SapGoldBadge from './components/SapGoldBadge'
import { useState } from 'react'

function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col min-h-screen bg-surface">
        <NavBar />

        <SapGoldBadge contactOpen={contactOpen} />
        <FloatingContact isOpen={contactOpen} setIsOpen={setContactOpen} />
        <Footer />
      </div>

    </>
  )
}

export default App
