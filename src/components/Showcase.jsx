import { useState, useLayoutEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { photo } from '../photo.js'

const SCENES = [
  {
    name: 'stage',
    alt: 'Ivory carved wedding stage with white flowers, a gilded sofa and red-carpeted steps',
    title: 'The stage',
    text: 'A carved ivory backdrop with white flowers, a gilded sofa at the centre and red-carpeted steps leading up.',
  },
  {
    name: 'mandap',
    wide: 'mandap-wide',
    alt: 'Indoor mandap with carved white pillars, cream drapes and a floral canopy',
    title: 'The mandap',
    text: 'Carved white pillars, cream drapes and a canopy of white and yellow flowers.',
  },
  {
    name: 'dome',
    wide: 'dome-wide',
    alt: 'Dome of fairy lights over tables and chairs on the lawn at night',
    title: 'The light dome',
    text: 'Fairy lights and draped fabric arch over tables and chairs on the lawn after dark.',
  },
]

const STAGE_RATIO = 1600 / 662
const NAV_HEIGHT = 78
const CONTACT_BAR = 72
const CAPTION_GAP = 16
const CAPTION_HEIGHT = 130

// Scroll positions for each step; portrait holds each caption for longer over a shorter section
const LANDSCAPE = {
  heading: [0.04, 0.14], grow: [0.04, 0.26], drift: 0.55,
  stageText: [0.25, 0.3, 0.37, 0.41], mandap: [0.41, 0.48, 0.55], mandapEnd: 0.82,
  mandapText: [0.53, 0.58, 0.65, 0.69], dome: [0.69, 0.84], domeText: [0.82, 0.87],
}
const PORTRAIT = {
  heading: [0.02, 0.1], grow: [0.02, 0.16], drift: 0.4,
  stageText: [0.11, 0.16, 0.34, 0.38], mandap: [0.38, 0.43, 0.48], mandapEnd: 0.76,
  mandapText: [0.45, 0.49, 0.64, 0.68], dome: [0.68, 0.8], domeText: [0.76, 0.81],
}

function Picture({ scene, sizes, className }) {
  const wide = scene.wide && photo(scene.wide)
  return (
    <picture>
      {wide && <source media="(orientation: landscape)" srcSet={wide.srcSet} sizes={sizes} width={wide.width} height={wide.height} />}
      <img {...photo(scene.name)} sizes={sizes} alt={scene.alt} loading="lazy" decoding="async" className={className} />
    </picture>
  )
}

function Heading() {
  return <h2 id="showcaseHeading" className="text-ivory text-[2rem] sm:text-5xl leading-tight">From recent functions</h2>
}

function CaptionText({ scene }) {
  return (
    <>
      <h3 className="text-ivory text-[1.75rem] sm:text-4xl leading-tight mb-2">{scene.title}</h3>
      <p className="text-ivory/90 text-base sm:text-lg leading-normal">{scene.text}</p>
    </>
  )
}

function Caption({ scene, progress, range, values, top }) {
  const opacity = useTransform(progress, range, values)
  const y = useTransform(opacity, [0, 1], [18, 0])

  return (
    <motion.div style={{ opacity, y, top }} className={`absolute left-5 sm:left-10 right-5 max-w-md ${top === undefined ? 'bottom-[calc(6rem+env(safe-area-inset-bottom))] md:bottom-10' : ''}`}>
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

  // Portrait screens keep each photo in a shorter box, with its caption directly beneath
  const portrait = h + NAV_HEIGHT > w
  const t = portrait ? PORTRAIT : LANDSCAPE
  const usable = h - (w < 768 ? CONTACT_BAR : 0)
  const maxH = usable - CAPTION_GAP - CAPTION_HEIGHT
  const boxH = portrait ? Math.min(w * 4 / 3, h * 0.68, maxH) : h
  const endH = portrait ? Math.min(w * 1.05, h * 0.55, maxH) : h
  const groupTop = (photoH) => Math.max(0, (usable - photoH - CAPTION_GAP - CAPTION_HEIGHT) / 2)
  const boxTop = portrait ? groupTop(boxH) : 0
  const endTop = portrait ? groupTop(endH) : 0
  const startTop = portrait ? 136 : Math.max(h * 0.28, 140)
  const startW = portrait ? w * 0.88 : Math.min(w * 0.88, (h - startTop - 32) * STAGE_RATIO)
  const startH = portrait ? endH : startW / STAGE_RATIO
  const startSide = (w - startW) / 2

  const imgW = Math.max(w, endH * STAGE_RATIO)
  const imgH = imgW / STAGE_RATIO
  const startScale = Math.max(startH / imgH, startW / imgW)
  const captionTop = (photoTop, photoH) => portrait ? photoTop + photoH + CAPTION_GAP : undefined

  const inset = (gap) => [
    `inset(${startTop + gap}px ${startSide + gap}px ${h - startTop - startH + gap}px ${startSide + gap}px round 4px)`,
    `inset(${endTop}px 0px ${h - endTop - endH}px 0px round 0px)`,
  ]
  const frameClip = useTransform(p, t.grow, inset(0))
  const stageClip = useTransform(p, t.grow, inset(1))
  const stageScale = useTransform(p, [...t.grow, t.drift], [startScale, 1, 1.06])
  const stageY = useTransform(p, t.grow, [startTop + startH / 2 - (endTop + endH / 2), 0])

  const headingOpacity = useTransform(p, t.heading, [1, 0])
  const headingY = useTransform(p, t.heading, [0, -30])

  const mandapClip = useTransform(p, t.mandap, [
    'inset(100% 0% 0% 0% round 50% 50% 0% 0% / 35% 35% 0% 0%)',
    'inset(45% 0% 0% 0% round 50% 50% 0% 0% / 35% 35% 0% 0%)',
    'inset(0% 0% 0% 0% round 0% 0% 0% 0% / 0% 0% 0% 0%)',
  ])
  const mandapScale = useTransform(p, [t.mandap[0], t.mandapEnd], [1, 1.05])

  const domeY = ((boxTop + boxH * 0.53) / h) * 100
  const domeClip = useTransform(p, t.dome, [`circle(0% at 50% ${domeY}%)`, `circle(95% at 50% ${domeY}%)`])
  const domeScale = useTransform(p, [t.dome[0], 1], [1, 1.05])

  const shadeOpacity = useTransform(p, [0.2, 0.28], [0, 1])

  return (
    <section ref={sectionRef} id="showcase" className="relative h-[350vh] portrait:h-[270vh] bg-night" aria-labelledby="showcaseHeading">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div ref={areaRef} className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ top: NAV_HEIGHT }}>
          <motion.div style={{ clipPath: frameClip }} className="absolute inset-0 bg-marigold" />

          <motion.div style={{ clipPath: stageClip }} className="absolute inset-0 bg-night">
            <motion.div
              className="absolute"
              style={{ width: imgW, height: imgH, left: (w - imgW) / 2, top: endTop + (endH - imgH) / 2, y: stageY, scale: stageScale }}
            >
              <Picture scene={SCENES[0]} sizes={`${Math.ceil(imgW)}px`} className="w-full h-full max-w-none object-cover" />
            </motion.div>
          </motion.div>

          <motion.div style={{ clipPath: mandapClip }} className="absolute inset-0 bg-night">
            <div className="absolute inset-x-0 overflow-hidden" style={{ top: boxTop, height: boxH }}>
              <motion.div style={{ scale: mandapScale }} className="h-full origin-top">
                <Picture scene={SCENES[1]} sizes="100vw" className="w-full h-full object-cover object-[center_8%]" />
              </motion.div>
            </div>
          </motion.div>

          <motion.div style={{ clipPath: domeClip }} className="absolute inset-0 bg-night">
            <div className="absolute inset-x-0 overflow-hidden" style={{ top: boxTop, height: boxH }}>
              <motion.div style={{ scale: domeScale }} className="h-full origin-top">
                <Picture scene={SCENES[2]} sizes="100vw" className="w-full h-full object-cover object-[center_10%] portrait:object-[center_65%]" />
              </motion.div>
            </div>
          </motion.div>

          {!portrait && (
            <motion.div
              style={{ opacity: shadeOpacity }}
              className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-night/95 via-night/70 via-40% to-night/0 pointer-events-none"
            />
          )}

          <motion.div style={{ opacity: headingOpacity, y: headingY }} className="absolute inset-x-0 top-6 sm:top-10 section-shell">
            <Heading />
          </motion.div>

          <Caption scene={SCENES[0]} progress={p} range={t.stageText} values={[0, 1, 1, 0]} top={captionTop(endTop, endH)} />
          <Caption scene={SCENES[1]} progress={p} range={t.mandapText} values={[0, 1, 1, 0]} top={captionTop(boxTop, boxH)} />
          <Caption scene={SCENES[2]} progress={p} range={t.domeText} values={[0, 1]} top={captionTop(boxTop, boxH)} />
        </div>
      </div>
    </section>
  )
}

function StaticShowcase() {
  return (
    <section id="showcase" className="bg-night py-16 lg:py-28" aria-labelledby="showcaseHeading">
      <div className="section-shell">
        <div className="max-w-4xl mx-auto mb-8">
          <Heading />
        </div>
        <div className="max-w-4xl mx-auto space-y-14">
          {SCENES.map((scene) => (
            <figure key={scene.name}>
              <Picture scene={scene} sizes="(min-width: 936px) 896px, 100vw" className="w-full h-auto rounded" />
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
