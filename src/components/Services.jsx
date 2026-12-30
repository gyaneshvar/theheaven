import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const EVENTS = [
  { title: 'Weddings', desc: 'Wedding functions on the open lawn and in the indoor hall.' },
  { title: 'Engagements', desc: 'Ring ceremony and sagai functions with both families.' },
  { title: 'Birthdays', desc: 'Birthday parties for children and adults.' },
  { title: 'Receptions', desc: 'Reception evenings with dinner for your guests.' },
  { title: 'Sangeet and mehendi', desc: 'Pre-wedding functions with music and dance.' },
  { title: 'Corporate events', desc: 'Meetings, conferences and office functions.' },
]

const FACILITIES = [
  { title: 'Open lawn', desc: 'An open-air lawn for ceremonies and dining.' },
  { title: 'AC banquet hall', desc: 'An air-conditioned indoor hall.' },
  { title: 'Catering', desc: 'Food for your function, with the menu decided with you.' },
  { title: 'Parking', desc: 'Parking for your guests at the venue.' },
  { title: 'Tent, lights and generator', desc: 'Arranged for your function at an extra charge.' },
  { title: 'Flowers, stage and mandap', desc: 'Flower decoration, stage, mandap, gate and jaimala, arranged at an extra charge.' },
]

function Card({ title, desc, index }) {
  const ref    = useRef(null)
  const inView  = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 5) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="lux-panel rounded-2xl p-7 text-left shadow-sm hover:-translate-y-1.5 hover:shadow-md transition-all duration-300"
    >
      <h3 className="text-dark text-[1.2rem] mb-2">{title}</h3>
      <p className="text-[#525a66] text-[0.92rem] leading-relaxed">{desc}</p>
    </motion.div>
  )
}

function Grid({ id, title, subtitle, items }) {
  const ref    = useRef(null)
  const inView  = useInView(ref, { once: true, margin: '-60px' })

  return (
    <div>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-10"
      >
        <div className="flex items-center justify-center gap-4 mb-5" aria-hidden="true">
          <div className="flex-1 max-w-[80px] h-px bg-gold/50" />
          <span className="text-gold text-xl">✦</span>
          <div className="flex-1 max-w-[80px] h-px bg-gold/50" />
        </div>
        <h2 id={id} className="text-dark text-4xl sm:text-5xl text-balance">{title}</h2>
        <p className="text-gray-600 text-sm mt-3">{subtitle}</p>
      </motion.div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-6">
        {items.map((item, i) => <Card key={item.title} {...item} index={i} />)}
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-24 bg-cream" aria-labelledby="eventsHeading">
      <div className="section-shell space-y-24">
        <Grid id="eventsHeading" title="Functions we host" subtitle="Weddings, family functions and office events" items={EVENTS} />
        <Grid id="facilitiesHeading" title="Facilities" subtitle="What is at the venue and what we can arrange" items={FACILITIES} />
      </div>
    </section>
  )
}
