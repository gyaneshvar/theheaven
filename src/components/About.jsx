import { photo } from '../photo.js'

const FACTS = [
  'There is room for 500+ guests.',
  'We have 10+ years of experience and have hosted 1000+ events.',
  'Our average rating is 4.9★.',
  'We are at Chandmari Chauraha, near KGF Restaurant on Ring Road, and there is parking at the venue.',
]

export default function About() {
  return (
    <section id="about" className="bg-ivory py-16 lg:py-28" aria-label="About The Heaven">
      <div className="section-shell grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <h2 className="text-[2rem] sm:text-5xl leading-tight mb-6">
            A wedding lawn and banquet hall in Varanasi
          </h2>
          <p className="text-lg max-w-xl mb-8">
            The Heaven Banquet Lawn has an open lawn and an indoor AC banquet
            hall at Chandmari Chauraha. It is used for weddings, engagements,
            receptions, sangeet and other family functions.
          </p>
          <ul className="border-t border-ink/20" role="list">
            {FACTS.map((fact) => (
              <li key={fact} className="border-b border-ink/20 py-3 text-lg">{fact}</li>
            ))}
          </ul>
        </div>

        <img
          {...photo('10')}
          sizes="(min-width: 1024px) 620px, 100vw"
          alt="Guests at lit food counters on the lawn, under pink drapes and hanging decorations"
          loading="lazy"
          decoding="async"
          className="w-full aspect-4/3 object-cover rounded"
        />
      </div>
    </section>
  )
}
