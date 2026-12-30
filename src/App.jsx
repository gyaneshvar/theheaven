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
      <Navbar />
      <main>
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
