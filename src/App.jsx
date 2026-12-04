import AmbientBackground from './components/layout/AmbientBackground'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import PlaceholderBanner from './components/layout/PlaceholderBanner'
import ClosingCTA from './components/sections/ClosingCTA'
import ContactSection from './components/sections/ContactSection'
import Hero from './components/sections/Hero'
import ServicesSection from './components/sections/ServicesSection'
import TeamSection from './components/sections/TeamSection'

export default function App() {
  return (
    <>
      <AmbientBackground />
      <PlaceholderBanner />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <ServicesSection />
        <TeamSection />
        <ContactSection />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  )
}
