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
      <a href="#main-content" className="skip-link font-sans font-medium">
        Skip to content
      </a>
      <AmbientBackground />
      <PlaceholderBanner />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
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
