import './App.css'
import NavBar from './components/NavBar'
import Footer from './components/footer'
import FloatingContact from './components/floating-contact'

function App() {

  return (
    <>
      <div className="flex flex-col min-h-screen bg-surface">
        <NavBar />

        <FloatingContact />
        <Footer />
      </div>

    </>
  )
}

export default App
