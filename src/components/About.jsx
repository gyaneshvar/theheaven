import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function About() {
  const ref    = useRef(null)
  const inView  = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="bg-dark py-24 lg:py-28" aria-label="About The Heaven">
      <div className="section-shell grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-start">
        <div ref={ref}>
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-white text-4xl sm:text-5xl mb-6 text-balance"
          >
            A wedding lawn and banquet hall in Varanasi
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-white/75 text-[1.03rem] max-w-2xl mb-5 leading-relaxed"
          >
            The Heaven Banquet Lawn has an open lawn and an indoor AC banquet
            hall at Chandmari Chauraha. It is used for weddings, engagements,
            receptions, sangeet and other family functions.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-white/68 text-[1rem] max-w-2xl mb-8 leading-relaxed"
          >
            We also arrange tent, lights, generator, flower decoration, stage,
            mandap, gate and jaimala. These are charged separately.
          </motion.p>
        </div>

        <div className="lux-panel rounded-2xl p-7 sm:p-9 space-y-4 text-[#3f4650]">
          <p>There is room for 500+ guests.</p>
          <p>We have 10+ years of experience and have hosted 1000+ events.</p>
          <p>Our average rating is 4.9★.</p>
          <p>We are at Chandmari Chauraha, near KGF Restaurant on Ring Road, and there is parking at the venue.</p>
        </div>
      </div>
    </section>
  )
}
