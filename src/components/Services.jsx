import { photo } from '../photo.js'

const EVENTS = [
  { title: 'Weddings', hindi: 'शादी', desc: 'Wedding functions on the open lawn and in the indoor hall.' },
  { title: 'Engagements', hindi: 'सगाई', desc: 'Ring ceremony and sagai functions with both families.' },
  { title: 'Receptions', hindi: 'रिसेप्शन', desc: 'Reception evenings with dinner for your guests.' },
  { title: 'Sangeet and mehendi', hindi: 'संगीत और मेहंदी', desc: 'Pre-wedding functions with music and dance.' },
  { title: 'Birthdays', hindi: 'जन्मदिन', desc: 'Birthday parties for children and adults.' },
  { title: 'Corporate events', desc: 'Meetings, conferences and office functions.' },
]

const PHOTO_COLUMNS = [
  {
    span: 'md:col-span-7',
    photos: [
      {
        name: '4',
        alt: 'Large trees wrapped and hung with warm string lights at night',
        title: 'Tent, lights and generator',
        desc: 'Arranged for your function at an extra charge.',
        frame: 'aspect-4/3',
      },
      {
        name: '5',
        alt: 'Long row of buffet counters under blue and cream drapes with chandeliers',
        title: 'Catering',
        desc: 'Food for your function, with the menu decided with you.',
        frame: 'aspect-4/3',
      },
    ],
  },
  {
    span: 'md:col-span-5',
    photos: [
      {
        name: '11',
        alt: 'Rows of red chairs and two sofas set out on the grass at night',
        title: 'Open lawn',
        desc: 'An open-air lawn for ceremonies and dining.',
        frame: 'aspect-3/4',
      },
      {
        name: '6',
        alt: 'Entrance lined with white drapes, flower borders and chandeliers',
        title: 'Gate and flower decoration',
        desc: 'Arranged for your function at an extra charge.',
        frame: 'aspect-735/652 max-w-[700px]',
      },
    ],
  },
]

const MORE = [
  { title: 'AC banquet hall', desc: 'An air-conditioned indoor hall.' },
  { title: 'Parking', desc: 'Parking for your guests at the venue.' },
  { title: 'Stage, mandap and jaimala', desc: 'Arranged for your function at an extra charge.' },
]

function Heading({ id, title, subtitle }) {
  return (
    <div className="mb-8">
      <h2 id={id} className="text-[2rem] sm:text-5xl leading-tight">{title}</h2>
      <p className="mt-2 text-lg">{subtitle}</p>
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-16 lg:py-28 bg-ivory" aria-labelledby="eventsHeading">
      <div className="section-shell space-y-20 lg:space-y-28">
        <div>
          <Heading id="eventsHeading" title="Functions we host" subtitle="Weddings, family functions and office events" />
          <ul className="grid md:grid-cols-2 md:gap-x-16 border-t border-ink/20" role="list">
            {EVENTS.map(({ title, hindi, desc }) => (
              <li key={title} className="border-b border-ink/20 py-3.5">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h3 className="text-xl sm:text-2xl">{title}</h3>
                  {hindi && <span lang="hi" className="text-xl text-sindoor font-semibold leading-relaxed">{hindi}</span>}
                </div>
                <p className="text-ink/80">{desc}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Heading id="facilitiesHeading" title="Facilities" subtitle="What is at the venue and what we can arrange" />
          <div className="grid md:grid-cols-12 gap-8 md:gap-6 items-start">
            {PHOTO_COLUMNS.map(({ span, photos }) => (
              <div key={span} className={`${span} space-y-8`}>
                {photos.map(({ name, alt, title, desc, frame }) => (
                  <figure key={name}>
                    <img {...photo(name)} sizes="(min-width: 768px) 58vw, 100vw" alt={alt} loading="lazy" decoding="async" className={`w-full object-cover rounded ${frame}`} />
                    <figcaption className="mt-3">
                      <h3 className="text-xl">{title}</h3>
                      <p>{desc}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>

          <ul className="grid md:grid-cols-3 md:gap-x-6 mt-12 border-t border-ink/20" role="list">
            {MORE.map(({ title, desc }) => (
              <li key={title} className="py-4 border-b border-ink/20">
                <h3 className="text-xl">{title}</h3>
                <p>{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
