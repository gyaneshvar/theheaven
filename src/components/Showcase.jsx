import { useState, useLayoutEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

const SCENES = [
  {
    src: '/resources/stage.webp',
    alt: 'Ivory carved wedding stage with white flowers, a gilded sofa and red-carpeted steps',
    kicker: '01 · The Stage',
    title: 'Framed in Ivory',
    text: 'A carved ivory backdrop with white flowers, a gilded sofa at the centre and red-carpeted steps leading up.',
  },
  {
    src: '/resources/mandap.webp',
    wide: '/resources/mandap-wide.webp',
    alt: 'Indoor mandap with carved white pillars, cream drapes and a floral canopy',
    kicker: '02 · The Mandap',
    title: 'Beneath the Blooms',
    text: 'Carved white pillars, cream drapes and a canopy of white and yellow flowers.',
  },
  {
    src: '/resources/dome.webp',
    wide: '/resources/dome-wide.webp',
    alt: 'Dome of fairy lights over tables and chairs on the lawn at night',
    kicker: '03 · The Dome',
    title: 'A Sphere of Light',
    text: 'Fairy lights and draped fabric arch over tables and chairs on the lawn after dark.',
  },
]

const STAGE_RATIO = 1600 / 662
const NAV_HEIGHT = 78

function Picture({ scene, className }) {
  return (
    <picture>
      {scene.wide && <source media="(orientation: landscape)" srcSet={scene.wide} />}
      <img src={scene.src} alt={scene.alt} loading="lazy" decoding="async" className={className} />
    </picture>
  )
}

function Heading() {
  return (
    <>
      <p className="section-kicker mb-3">Scenes From The Heavens</p>
      <h2 id="showcaseHeading" className="text-white text-4xl sm:text-5xl text-balance">Step Into The Setting</h2>
    </>
  )
}

function CaptionText({ scene }) {
  return (
    <>
      <p className="section-kicker mb-2 text-gold-light!">{scene.kicker}</p>
      <h3 className="text-white text-3xl sm:text-4xl mb-2">{scene.title}</h3>
      <p className="text-white/80 text-sm sm:text-base leading-relaxed">{scene.text}</p>
    </>
  )
}

function Caption({ scene, progress, range, values }) {
  const opacity = useTransform(progress, range, values)
  const y = useTransform(opacity, [0, 1], [18, 0])

  return (
    <motion.div style={{ opacity, y }} className="absolute left-5 sm:left-10 right-5 bottom-8 sm:bottom-10 max-w-md">
      <CaptionText scene={scene} />
    </motion.div>
  )
}

const measure = () => ({ w: window.innerWidth, h: window.innerHeight - NAV_HEIGHT })

function ScrollShowcase() {
  const sectionRef = useRef(null)
  const areaRef = useRef(null)
  const [{ w, h }, setSize] = useState(measure)

  useLayoutEffect(() => {
    const onResize = () => setSize({ w: areaRef.current.clientWidth, h: areaRef.current.clientHeight })
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const { scrollYProgress: p } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })

  // Portrait screens keep each photo in a shorter box so the subject is not cropped away
  const portrait = h > w
  const boxH = portrait ? Math.min(w * 4 / 3, h * 0.68) : h
  const endH = portrait ? h * 0.44 : h
  const endTop = (boxH - endH) / 2
  const startTop = Math.max(h * (portrait ? 0.36 : 0.28), 140)
  const startW = Math.min(w * 0.88, (h - startTop - 32) * STAGE_RATIO)
  const startH = startW / STAGE_RATIO
  const startSide = (w - startW) / 2

  const imgW = Math.max(w, endH * STAGE_RATIO)
  const imgH = imgW / STAGE_RATIO
  const startScale = Math.max(startH / imgH, startW / imgW)

  const inset = (gap) => [
    `inset(${startTop + gap}px ${startSide + gap}px ${h - startTop - startH + gap}px ${startSide + gap}px round 16px)`,
    `inset(${endTop}px 0px ${h - endTop - endH}px 0px round 0px)`,
  ]
  const frameClip = useTransform(p, [0.04, 0.26], inset(0))
  const stageClip = useTransform(p, [0.04, 0.26], inset(1))
  const stageScale = useTransform(p, [0.04, 0.26, 0.55], [startScale, 1, 1.06])
  const stageY = useTransform(p, [0.04, 0.26], [startTop + startH / 2 - (endTop + endH / 2), 0])

  const headingOpacity = useTransform(p, [0.04, 0.14], [1, 0])
  const headingY = useTransform(p, [0.04, 0.14], [0, -30])

  const mandapClip = useTransform(p, [0.41, 0.48, 0.55], [
    'inset(100% 0% 0% 0% round 50% 50% 0% 0% / 35% 35% 0% 0%)',
    'inset(45% 0% 0% 0% round 50% 50% 0% 0% / 35% 35% 0% 0%)',
    'inset(0% 0% 0% 0% round 0% 0% 0% 0% / 0% 0% 0% 0%)',
  ])
  const mandapScale = useTransform(p, [0.41, 0.82], [1, 1.05])

  const domeY = (boxH * 0.53 / h) * 100
  const domeClip = useTransform(p, [0.69, 0.84], [`circle(0% at 50% ${domeY}%)`, `circle(95% at 50% ${domeY}%)`])
  const domeScale = useTransform(p, [0.69, 1], [1, 1.05])

  return (
    <section ref={sectionRef} id="showcase" className="relative h-[350vh] bg-dark" aria-labelledby="showcaseHeading">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div ref={areaRef} className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ top: NAV_HEIGHT }}>
          <motion.div style={{ clipPath: frameClip }} className="absolute inset-0 bg-gold/70" />

          <motion.div style={{ clipPath: stageClip }} className="absolute inset-0 bg-dark">
            <motion.div
              className="absolute"
              style={{ width: imgW, height: imgH, left: (w - imgW) / 2, top: endTop + (endH - imgH) / 2, y: stageY, scale: stageScale }}
            >
              <Picture scene={SCENES[0]} className="w-full h-full max-w-none object-cover" />
            </motion.div>
          </motion.div>

          <motion.div style={{ clipPath: mandapClip }} className="absolute inset-0 bg-dark">
            <div className="overflow-hidden" style={{ height: boxH }}>
              <motion.div style={{ scale: mandapScale }} className="h-full origin-top">
                <Picture scene={SCENES[1]} className="w-full h-full object-cover object-[center_8%]" />
              </motion.div>
            </div>
          </motion.div>

          <motion.div style={{ clipPath: domeClip }} className="absolute inset-0 bg-dark">
            <div className="overflow-hidden" style={{ height: boxH }}>
              <motion.div style={{ scale: domeScale }} className="h-full origin-top">
                <Picture scene={SCENES[2]} className="w-full h-full object-cover object-[center_10%] portrait:object-[center_65%]" />
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            style={{ opacity: useTransform(p, [0.2, 0.28], [0, 1]) }}
            className="absolute left-0 bottom-0 h-3/5 w-full landscape:w-3/4 bg-[radial-gradient(100%_100%_at_0%_100%,rgba(17,20,24,0.94),rgba(17,20,24,0.72)_45%,transparent)] pointer-events-none"
          />

          <motion.div style={{ opacity: headingOpacity, y: headingY }} className="absolute inset-x-0 top-6 sm:top-10 section-shell text-center">
            <Heading />
          </motion.div>

          <Caption scene={SCENES[0]} progress={p} range={[0.25, 0.3, 0.37, 0.41]} values={[0, 1, 1, 0]} />
          <Caption scene={SCENES[1]} progress={p} range={[0.53, 0.58, 0.65, 0.69]} values={[0, 1, 1, 0]} />
          <Caption scene={SCENES[2]} progress={p} range={[0.82, 0.87]} values={[0, 1]} />
        </div>
      </div>
    </section>
  )
}

function StaticShowcase() {
  return (
    <section id="showcase" className="bg-dark py-24" aria-labelledby="showcaseHeading">
      <div className="section-shell">
        <div className="text-center mb-11">
          <Heading />
        </div>
        <div className="max-w-4xl mx-auto space-y-14">
          {SCENES.map((scene) => (
            <figure key={scene.src}>
              <Picture scene={scene} className="w-full h-auto rounded-2xl border border-gold/40" />
              <figcaption className="mt-5">
                <CaptionText scene={scene} />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Showcase() {
  return useReducedMotion() ? <StaticShowcase /> : <ScrollShowcase />
}
