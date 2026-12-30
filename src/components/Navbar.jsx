import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo.jsx'

const NAV_LINKS = [
  { label: 'Home',     href: '#home' },
  { label: 'About',    href: '#about' },
  { label: 'Gallery',  href: '#gallery' },
  { label: 'Services', href: '#services' },
  { label: 'Contact',  href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-[78px] flex items-center px-5 border-b text-ivory transition-colors duration-300 ${
        scrolled || menuOpen ? 'bg-night border-ivory/15' : 'bg-transparent border-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-between w-full max-w-[1300px] mx-auto">
        <a href="#home" className="flex items-center gap-3" aria-label="The Heaven Banquet Lawn home">
          <Logo alt="" />
          <div className="flex flex-col leading-tight">
            <span className="font-display font-bold text-lg">The Heaven</span>
            <span className="text-sm text-ivory/85">Banquet Lawn</span>
          </div>
        </a>

        <ul className="hidden md:flex items-center gap-5 lg:gap-8" role="list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="font-semibold py-2 underline-offset-8 decoration-2 decoration-marigold hover:underline"
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="inline-block bg-marigold text-ink font-semibold px-5 py-2 rounded hover:bg-ivory transition-colors"
            >
              Book now
            </a>
          </li>
        </ul>

        <button
          className="md:hidden flex flex-col items-center justify-center gap-[5px] w-11 h-11 -mr-2 z-10"
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className={`block w-6 h-[2px] bg-ivory transition-all duration-300 origin-center ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`block w-6 h-[2px] bg-ivory transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-[2px] bg-ivory transition-all duration-300 origin-center ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="absolute top-full left-0 right-0 bg-night border-b border-ivory/15 pt-2 pb-6 px-5 md:hidden"
          >
            <ul className="flex flex-col" role="list">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href} className="border-b border-ivory/15">
                  <a
                    href={href}
                    onClick={close}
                    className="block py-3 text-lg font-semibold hover:text-marigold transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="pt-5">
                <a
                  href="#contact"
                  onClick={close}
                  className="inline-block bg-marigold text-ink font-semibold px-5 py-2.5 rounded hover:bg-ivory transition-colors"
                >
                  Book now
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
