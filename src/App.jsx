import AmbientBackground from './components/layout/AmbientBackground'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import PlaceholderBanner from './components/layout/PlaceholderBanner'

export default function App() {
  return (
    <>
      <AmbientBackground />
      <PlaceholderBanner />
      <Navbar />
      <main className="relative z-10">
        <p className="flex min-h-screen items-center justify-center bg-ink font-sans text-white/70 antialiased">
          Scaffold OK — Emonit Centre
        </p>
      </main>
      <Footer />
    </>
  )
}
