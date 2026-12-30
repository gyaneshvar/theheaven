import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { OWNER_TEL, WA_URL } from '../contact.js'
import { photo } from '../photo.js'

const PHOTO_SIZES = '(min-width: 1024px) 62vw, 100vw'

function AisleLayers({ progress }) {
  const ref = useRef(null)
  const [ready, setReady] = useState(false)
  const plate = useTransform(progress, [0, 1], [1, 1.2])
  const canopy = useTransform(progress, [0, 1], [1, 1.35])
  const chairs = useTransform(progress, [0, 1], [1, 1.8])
  const left = useTransform(progress, [0, 1], ['0%', '-8%'])
  const right = useTransform(progress, [0, 1], ['0%', '8%'])

  useEffect(() => {
    const decoded = Array.from(ref.current.querySelectorAll('img'), (img) => img.decode())
    Promise.all(decoded).then(() => setReady(true), () => {})
  }, [])

  const layers = [
    { name: 'aisle-plate', style: { scale: plate } },
    { name: 'aisle-canopy', style: { scale: canopy } },
    { name: 'aisle-chairs', style: { scale: chairs, x: left }, clip: '[clip-path:inset(0_50%_0_0)]' },
    { name: 'aisle-chairs', style: { scale: chairs, x: right }, clip: '[clip-path:inset(0_0_0_50%)]' },
  ]

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden transition-opacity duration-300 ${ready ? '' : 'opacity-0'}`}>
      {layers.map(({ name, style, clip = '' }, i) => (
        <motion.img
          key={i}
          {...photo(name)}
          sizes={PHOTO_SIZES}
          alt=""
          style={style}
          className={`absolute inset-0 w-full h-full object-cover origin-[50%_48%] will-change-transform ${clip}`}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const heroRef = useRef(null)
  const photoRef = useRef(null)
  const imgRef = useRef(null)
  const headingRef = useRef(null)
  const [photoLoaded, setPhotoLoaded] = useState(false)
  const [{ pin, distance }, setAisle] = useState({ pin: false, distance: 1 })

  const { scrollY } = useScroll()
  const progress = useTransform(scrollY, [0, distance], [0, 1])

  useEffect(() => {
    imgRef.current.decode().then(() => setPhotoLoaded(true), () => {})
  }, [])

  // Pin only where the photo and heading fit above the contact bar, or the whole hero where there is no bar
  useLayoutEffect(() => {
    if (reduceMotion) return
    const measure = () => {
      const hero = heroRef.current
      const desktop = window.matchMedia('(min-width: 64rem)').matches
      const viewport = document.documentElement.clientHeight
      const bar = document.querySelector('nav[aria-label="Call or WhatsApp"]').offsetHeight
      const bottom = bar === 0
        ? hero.offsetHeight
        : headingRef.current.getBoundingClientRect().bottom - hero.getBoundingClientRect().top + 8
      const pin = bottom <= viewport - bar
      const distance = pin ? Math.round(viewport * (desktop ? 0.7 : 0.4)) : photoRef.current.offsetHeight
      setAisle({ pin, distance })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(heroRef.current)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [reduceMotion])

  return (
    <section id="home" className="bg-night text-ivory">
      <div
        ref={heroRef}
        className={`${pin ? 'sticky top-0' : 'relative'} overflow-hidden lg:flex lg:items-center ${
          reduceMotion ? 'lg:min-h-[max(620px,calc(100svh-6rem))]' : 'lg:min-h-[max(620px,100svh)]'
        }`}
      >
        <div ref={photoRef} className="relative h-[38svh] min-h-[280px] md:h-[52svh] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[62%]">
          <img
            ref={imgRef}
            {...photo('home')}
            sizes={PHOTO_SIZES}
            fetchPriority="high"
            alt="Lit wedding stage under a red canopy, with rows of red and gold chairs"
            className="w-full h-full object-cover"
          />
          {!reduceMotion && photoLoaded && <AisleLayers progress={progress} />}
          <div className="absolute -inset-px bg-linear-to-t from-night to-night/0 to-40% lg:bg-linear-to-r lg:to-45%" />
        </div>

        <div className="relative section-shell w-full pt-2 pb-10 lg:pt-[78px] lg:pb-0">
          <div className="max-w-xl">
            <p lang="hi" className="text-marigold font-display font-bold text-[1.4rem] sm:text-3xl leading-relaxed mb-2">
              शादी · सगाई · रिसेप्शन · संगीत
            </p>
            <h1 ref={headingRef} className="text-[2rem] sm:text-5xl lg:text-[3.5rem] leading-tight mb-4">
              Wedding lawn and banquet hall on Ring Road, Varanasi
            </h1>
            <p className="text-ivory/85 text-lg max-w-lg mb-7">
              An open lawn and an indoor hall at Chandmari Chauraha, near KGF
              Restaurant, for weddings, engagements, receptions, sangeet and
              family functions.
            </p>
            <div className="flex gap-3 flex-wrap items-center">
              <a
                href={OWNER_TEL}
                className="bg-marigold text-ink font-semibold text-lg px-6 py-3 rounded hover:bg-ivory transition-colors whitespace-nowrap"
              >
                Call 96513 70469
              </a>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-whatsapp text-ink font-semibold text-lg px-6 py-3 rounded hover:bg-ivory transition-colors whitespace-nowrap"
              >
                WhatsApp us
              </a>
              <a href="#gallery" className="text-lg underline underline-offset-4 decoration-ivory/50 px-1 py-3 hover:text-marigold transition-colors">
                View gallery
              </a>
            </div>
          </div>
        </div>
      </div>
      {pin && <div style={{ height: distance }} />}
    </section>
  )
}
