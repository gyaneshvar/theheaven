import { motion } from 'framer-motion'
import { OWNER_TEL, WA_URL } from '../contact.js'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16, delayChildren: 0.25 } },
}

const item = {
  hidden: { opacity: 0, y: 26 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/resources/home.webp')" }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[#101319]/60 via-[#111418]/68 to-[#111418]/90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(200,168,96,0.2),transparent_32%),radial-gradient(circle_at_82%_16%,rgba(88,134,169,0.26),transparent_34%)]" />

      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 section-shell grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-end pb-10 lg:pb-16"
      >
        <div>
          <motion.span
            variants={item}
            lang="hi"
            className="inline-block text-gold-light text-base font-semibold mb-4"
          >
            शादी · सगाई · रिसेप्शन · संगीत
          </motion.span>

          <motion.h1
            variants={item}
            className="text-white text-balance text-4xl sm:text-5xl lg:text-6xl drop-shadow-2xl leading-[1.08]"
          >
            Wedding lawn and banquet hall on Ring Road, Varanasi
          </motion.h1>

          <motion.div variants={item} className="flex items-center gap-3 my-7">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold" />
            <div className="w-2 h-2 bg-gold rotate-45 flex-shrink-0" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold" />
          </motion.div>

          <motion.p
            variants={item}
            className="text-white/80 text-base sm:text-lg max-w-xl mb-9 leading-relaxed"
          >
            An open lawn and an indoor hall at Chandmari Chauraha, near KGF
            Restaurant, for weddings, engagements, receptions, sangeet and
            family functions.
          </motion.p>

          <motion.div variants={item} className="flex gap-4 flex-wrap items-center">
            <a
              href={OWNER_TEL}
              className="bg-gold text-dark font-bold text-[0.78rem] tracking-[2.5px] uppercase px-8 py-3.5 rounded hover:bg-gold-light hover:-translate-y-0.5 transition-all duration-300 shadow-[0_4px_20px_rgba(200,168,96,0.45)] whitespace-nowrap"
            >
              Call 96513 70469
            </a>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white border border-white/50 font-bold text-[0.78rem] tracking-[2.5px] uppercase px-8 py-3.5 rounded hover:border-gold hover:text-gold-light hover:-translate-y-0.5 transition-all duration-300"
            >
              WhatsApp us
            </a>
            <a href="#gallery" className="text-white/80 text-sm underline underline-offset-4 py-2 hover:text-gold-light transition-colors">
              View Gallery
            </a>
          </motion.div>
        </div>

        <motion.div
          variants={item}
          className="lux-panel rounded-2xl p-6 sm:p-7 text-dark max-w-[420px] w-full justify-self-center lg:justify-self-end"
        >
          <h2 className="text-2xl sm:text-[1.9rem] mb-4 leading-tight">
            What we can arrange
          </h2>
          <ul className="space-y-3.5 text-[0.95rem] text-[#38404a]">
            <li>Tent, lights and generator</li>
            <li>Flower decoration</li>
            <li>Stage and mandap</li>
            <li>Gate and jaimala</li>
          </ul>
          <p className="mt-4 text-sm text-[#525a66]">These are charged separately.</p>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        <div className="w-5 h-5 border-r-2 border-b-2 border-gold rotate-45" />
      </motion.div>
    </section>
  )
}
