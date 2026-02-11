import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import HeroSection from './components/HeroSection'
import About from './components/About'
import Services from './components/Services'
import Experience from './components/Experience'
import Testimonials from './components/Philosophy'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CryptoLLCForm from './components/CryptoLLCForm'  // new page

function HomePage() {
  // Keep your current layout for the main page
  return (
    <>
      <HeroSection />
      <About />
      <Services />
      <Experience />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create-llc" element={<CryptoLLCForm />} />
      </Routes>
    </Router>
  )
}

export default App
