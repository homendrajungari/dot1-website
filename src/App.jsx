import './App.css'
import NavBar from './components/NavBar'
import Footer from './components/footer'
import FloatingContact from './components/floating-contact'
import SapGoldBadge from './components/SapGoldBadge'
import Home from './pages/Home'
import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import SapServices from './pages/services/SapServices'
import UkgServicesPage from './pages/services/UkgServicesPage'
import NotFound from './pages/NotFound'
import ProductSuitePage from './pages/services/ProductSuitePage'
import DigitalTransformationCloudPage from './pages/services/DigitalTransformationCloudPage'
import ManagementConsultingPage from './pages/services/ManagementConsultingPage'
import MediaEntertainmentPage from './pages/industries/MediaEntertainmentPage'
import RetailPage from './pages/industries/RetailPage'
import EdTech from './pages/industries/EdTech'
import Automobile from './pages/industries/Automobile'
import Others from './pages/industries/Others'
import About from './pages/About'
import Leadership from './pages/Leadership'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import Terms from './pages/Terms'
import PrivacyStatement from './pages/PrivacyStatement'


function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col min-h-screen bg-surface">
        <NavBar />

        <main className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services/sap" element={<SapServices />} />
            <Route path="/services/product-suite" element={<ProductSuitePage />} />
            <Route path="/services/ukg" element={<UkgServicesPage />} />
            <Route path="/services/digital-transformation" element={<DigitalTransformationCloudPage />} />
            <Route path="/services/management-consulting" element={<ManagementConsultingPage />} />
            <Route path="/industries/media" element={<MediaEntertainmentPage />} />
            <Route path="/industries/retail" element={<RetailPage />} />
            <Route path="/industries/ed-tech" element={<EdTech />} />
            <Route path="/industries/automobile" element={<Automobile />} />
            <Route path="/industries/others" element={<Others />} />
            <Route path="/about" element={<About />} />
            <Route path="/about/leadership" element={<Leadership />} />
            <Route path="/about/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<PrivacyStatement />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>


        <SapGoldBadge contactOpen={contactOpen} />
        <FloatingContact isOpen={contactOpen} setIsOpen={setContactOpen} />
        <Footer />
      </div>

    </>
  )
}

export default App
