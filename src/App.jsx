import AmbientBackground from './components/layout/AmbientBackground'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import PlaceholderBanner from './components/layout/PlaceholderBanner'
import Hero from './components/sections/Hero'

export default function App() {
  return (
    <>
      <AmbientBackground />
      <PlaceholderBanner />
      <Navbar />
      <main className="relative z-10">
        <Hero />
      </main>
      <Footer />
    </>
  )
}
