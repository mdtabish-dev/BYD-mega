
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import PickupSection from './components/PickupSection'
import Gallery from './components/Gallery'
import OffroadSection from './components/OffroadSection'
import SafetySection from './components/SafetySection'
import CapabilitySection from './components/CapabilitySection'
import V2LSection from './components/V2LSection'
import TechnologySection from './components/TechnologySection'
import Footer from './components/Footer'

function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <PickupSection />
      <Gallery />
      <OffroadSection />
      <SafetySection />
      <CapabilitySection />
      <V2LSection />
      <TechnologySection />
      <Footer />
    </main>
  )
}

export default App
