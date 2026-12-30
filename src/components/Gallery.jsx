import { useState, useRef } from 'react'
import { photo } from '../photo.js'

const PHOTOS = [
  { name: 'stage', alt: 'Ivory carved wedding stage with white flowers and red-carpeted steps', tile: 'col-span-2' },
  { name: 'dome-wide', alt: 'Dome of fairy lights over tables and chairs on the lawn at night', tile: 'md:col-span-2 md:row-span-2' },
  { name: '6', alt: 'Entrance lined with white drapes, flower borders and chandeliers' },
  { name: 'mandap-wide', alt: 'Indoor mandap with carved white pillars, cream drapes and a floral canopy' },
  { name: '7', alt: 'Stage with a flower frame, fan-shaped backdrop and purple lighting' },
  { name: '4', alt: 'Large trees wrapped and hung with warm string lights at night' },
  { name: '2', alt: 'Arched walkway with a red carpet and hanging white drapes' },
  { name: '5', alt: 'Long row of buffet counters under blue and cream drapes with chandeliers', tile: 'col-span-2 md:col-span-1' },
  { name: '11', alt: 'Rows of red chairs and two sofas set out on the grass at night', tile: 'row-span-2 md:row-span-1', crop: 'object-[center_70%]' },
  { name: '10', alt: 'Guests at lit food counters on the lawn under pink drapes and hanging decorations' },
  { name: '3', alt: 'Decorated counter with a Ganesh idol in front of trees hung with lights' },
  { name: '1', alt: 'People at lit counters on the grass beside cream curtains', tile: 'col-span-2 md:col-span-1' },
]
const PHONE_COUNT = 8
const SWIPE_THRESHOLD = 50

const controlCls = 'h-12 min-w-12 px-4 rounded bg-night text-ivory border border-ivory/40 font-semibold hover:bg-marigold hover:text-ink transition-colors'

export default function Gallery() {
  const [idx, setIdx] = useState(null)
  const [showAll, setShowAll] = useState(false)

  const dialogRef = useRef(null)
  const thumbs = useRef([])
  const opener = useRef(0)
  const touchStart = useRef(null)

  const open = (i) => {
    opener.current = i
    setIdx(i)
    document.documentElement.style.overflow = 'hidden'
    dialogRef.current.showModal()
  }

  const close = () => dialogRef.current.close()

  const onClose = () => {
    document.documentElement.style.overflow = ''
    setIdx(null)
    thumbs.current[opener.current].focus({ preventScroll: true })
  }

  const step = (d) => setIdx(i => (i + d + PHOTOS.length) % PHOTOS.length)

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') step(-1)
    if (e.key === 'ArrowRight') step(1)
  }

  const onTouchStart = (e) => {
    touchStart.current = e.touches.length === 1 ? e.touches[0] : null
  }
  const onTouchEnd = (e) => {
    if (!touchStart.current || window.visualViewport.scale > 1) return
    const dx = e.changedTouches[0].clientX - touchStart.current.clientX
    const dy = e.changedTouches[0].clientY - touchStart.current.clientY
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
  }

  const onBackdropClick = (e) => { if (e.target.dataset.backdrop) close() }

  const showAllPhotos = () => {
    setShowAll(true)
    requestAnimationFrame(() => thumbs.current[PHONE_COUNT].focus({ preventScroll: true }))
  }

  return (
    <section id="gallery" className="py-16 lg:py-28 bg-lawn text-ivory" aria-labelledby="galleryHeading">
      <div className="section-shell">
        <div className="mb-8">
          <h2 id="galleryHeading" className="text-[2rem] sm:text-5xl leading-tight">Photos</h2>
          <p className="mt-2 text-lg">Tap a photo to see it larger</p>
        </div>

        <div className="@container">
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-2 auto-rows-[calc((100cqw-0.5rem)*0.375)] md:auto-rows-[calc((100cqw-1.5rem)*0.1875)]" role="list">
            {PHOTOS.map(({ name, alt, tile = '', crop = '' }, i) => (
              <li key={name} className={`${tile} ${!showAll && i >= PHONE_COUNT ? 'max-md:hidden' : ''}`}>
                <button
                  ref={el => { thumbs.current[i] = el }}
                  onClick={() => open(i)}
                  className="block w-full h-full rounded overflow-hidden bg-night cursor-pointer"
                >
                  <span className="sr-only">View larger: </span>
                  <img
                    {...photo(name)}
                    sizes={`(min-width: 768px) ${tile === 'col-span-2' || tile.includes('md:col-span-2') ? 50 : 25}vw, ${tile.startsWith('col-span-2') ? 100 : 50}vw`}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${crop}`}
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {!showAll && (
          <button onClick={showAllPhotos} className={`md:hidden w-full mt-4 ${controlCls}`}>
            Show all photos
          </button>
        )}
      </div>

      <dialog
        ref={dialogRef}
        data-backdrop="true"
        onClose={onClose}
        onClick={onBackdropClick}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-label="Photo viewer"
        className="fixed inset-0 w-full h-dvh max-w-none max-h-none bg-night text-ivory open:flex flex-col motion-safe:transition-opacity starting:opacity-0"
      >
        {idx !== null && (
          <>
            <div data-backdrop="true" className="flex items-center justify-between gap-4 pt-[max(0.75rem,env(safe-area-inset-top))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]">
              <p aria-live="polite">{idx + 1} / {PHOTOS.length}</p>
              <button onClick={close} className={controlCls}>Close</button>
            </div>

            <div data-backdrop="true" className="relative flex-1 min-h-0 m-3">
              <img
                key={idx}
                src={photo(PHOTOS[idx].name).src}
                alt={PHOTOS[idx].alt}
                className="absolute inset-0 m-auto max-w-full max-h-full object-contain motion-safe:transition-opacity starting:opacity-0"
              />
            </div>

            <div data-backdrop="true" className="flex justify-center gap-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <button onClick={() => step(-1)} className={`w-32 ${controlCls}`}>Previous</button>
              <button onClick={() => step(1)} className={`w-32 ${controlCls}`}>Next</button>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}
