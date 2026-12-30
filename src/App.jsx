import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Showcase from './components/Showcase.jsx'
import Gallery from './components/Gallery.jsx'
import Services from './components/Services.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ContactBar from './components/ContactBar.jsx'

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-3 focus:rounded focus:bg-marigold focus:text-ink focus:font-semibold">
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex="-1" className="outline-none">
        <Hero />
        <About />
        <Showcase />
        <Gallery />
        <Services />
        <Contact />
      </main>
      <Footer />
      <ContactBar />
    </>
  )
}
