import { OWNER_TEL, WA_URL } from '../contact.js'
import { photo } from '../photo.js'

export default function Hero() {
  return (
    <>
      <section id="home" className="relative overflow-hidden bg-night text-ivory lg:min-h-[max(620px,calc(100svh-6rem))] lg:flex lg:items-center">
        <div className="relative h-[38svh] min-h-[280px] md:h-[52svh] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[62%]">
          <img
            {...photo('home')}
            sizes="(min-width: 1024px) 62vw, 100vw"
            fetchPriority="high"
            alt="Lit wedding stage under a red canopy, with rows of red and gold chairs"
            className="w-full h-full object-cover"
          />
          <div className="absolute -inset-px bg-linear-to-t from-night to-night/0 to-40% lg:bg-linear-to-r lg:to-45%" />
        </div>

        <div className="relative section-shell w-full pt-2 pb-10 lg:pt-[78px] lg:pb-0">
          <div className="max-w-xl">
            <p lang="hi" className="text-marigold font-display font-bold text-[1.4rem] sm:text-3xl leading-relaxed mb-2">
              शादी · सगाई · रिसेप्शन · संगीत
            </p>
            <h1 className="text-[2rem] sm:text-5xl lg:text-[3.5rem] leading-tight mb-4">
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
      </section>

      <div className="bg-sindoor text-ivory py-5">
        <div className="section-shell lg:flex lg:items-baseline lg:gap-6">
          <h2 className="text-xl shrink-0">What we can arrange</h2>
          <p>
            Tent, lights and generator, flower decoration, stage and mandap, gate
            and jaimala. These are charged separately.
          </p>
        </div>
      </div>
    </>
  )
}
