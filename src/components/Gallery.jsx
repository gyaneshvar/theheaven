import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const IMAGES = [
  '/resources/stage.webp',
  '/resources/mandap-wide.webp',
  '/resources/dome-wide.webp',
  ...[1, 2, 3, 4, 5, 6, 7, 9, 10, 11].map(n => `/resources/${n}.webp`),
]
const AUTOPLAY_MS = 4000
const SWIPE_THRESHOLD = 50

const slideVariants = {
  enter:  (d) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0.3 }),
  center: { x: 0, opacity: 1 },
  exit:   (d) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0.3 }),
}

export default function Gallery() {
  const [idx, setIdx]     = useState(0)
  const [dir, setDir]     = useState(1)
  const [epoch, setEpoch] = useState(0) // increment on manual nav to reset timer

  const touchStartX = useRef(0)

  const go = (to, d = 1) => {
    setDir(d)
    setIdx(((to % IMAGES.length) + IMAGES.length) % IMAGES.length)
    setEpoch(e => e + 1)
  }

  const next = () => go(idx + 1, 1)
  const prev = () => go(idx - 1, -1)

  // Autoplay — resets when user navigates manually (epoch change)
  useEffect(() => {
    const id = setInterval(() => {
      setDir(1)
      setIdx(i => (i + 1) % IMAGES.length)
    }, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [epoch])

  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX }
  const onTouchEnd   = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > SWIPE_THRESHOLD) diff > 0 ? next() : prev()
  }

  return (
    <section id="gallery" className="py-16 lg:py-28 bg-lawn text-ivory" aria-labelledby="galleryHeading">

      <div className="section-shell mb-8">
        <h2 id="galleryHeading" className="text-[2rem] sm:text-5xl leading-tight">Photos</h2>
        <p className="mt-2 text-lg">Swipe or use the arrows to see more</p>
      </div>

      <div
        className="relative w-full overflow-hidden bg-night"
        style={{ height: 'clamp(290px, 58vw, 620px)' }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        role="region"
        aria-label="Photo gallery slideshow"
      >
        <AnimatePresence custom={dir} initial={false}>
          <motion.div
            key={idx}
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-0"
          >
            <img
              src={IMAGES[idx]}
              alt={`The Heaven Banquet Lawn — photo ${idx + 1}`}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        <button
          onClick={prev}
          aria-label="Previous image"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded bg-night text-ivory border border-ivory/40 flex items-center justify-center hover:bg-marigold hover:text-ink transition-colors text-lg"
        >
          &#10094;
        </button>
        <button
          onClick={next}
          aria-label="Next image"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded bg-night text-ivory border border-ivory/40 flex items-center justify-center hover:bg-marigold hover:text-ink transition-colors text-lg"
        >
          &#10095;
        </button>
      </div>

      <div className="section-shell">
        <div
          className="flex justify-center pt-3"
          role="tablist"
          aria-label="Gallery navigation dots"
        >
          {IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i, i > idx ? 1 : -1)}
              aria-label={`Go to image ${i + 1}`}
              role="tab"
              aria-selected={i === idx}
              className="group w-6 h-8 px-0.5 cursor-pointer"
            >
              <span className={`block h-1 transition-colors ${i === idx ? 'bg-marigold' : 'bg-ivory/50 group-hover:bg-ivory/80'}`} />
            </button>
          ))}
        </div>
        <p className="text-center text-sm text-ivory/85" aria-live="polite">
          {idx + 1} / {IMAGES.length}
        </p>
      </div>
    </section>
  )
}
