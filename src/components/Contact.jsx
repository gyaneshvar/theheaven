import { useState } from 'react'
import { OWNER_TEL, OWNER_PHONE, MANAGER_TEL, MANAGER_PHONE, EMAIL, WA_URL } from '../contact.js'

function WhatsAppIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

function InfoRow({ label, children }) {
  return (
    <div className="border-t border-ivory/25 py-4">
      <h4 className="text-base text-marigold">{label}</h4>
      <div>{children}</div>
    </div>
  )
}

function Person({ role, name, tel, phone, children }) {
  return (
    <div className="border-t border-ivory/25 py-4 flex items-center justify-between gap-4">
      <div>
        <p>{role}: {name}</p>
        <a href={tel} className="inline-block py-1 text-[1.75rem] font-semibold whitespace-nowrap underline underline-offset-4 decoration-2 decoration-marigold hover:text-marigold transition-colors">
          {phone}
        </a>
      </div>
      {children}
    </div>
  )
}

const inputCls = 'w-full px-3.5 py-2.5 border border-ink/50 rounded text-base text-ink bg-ivory placeholder:text-ink/70 focus:border-ink'
const labelCls = 'block font-semibold mb-1'

export default function Contact() {
  const [result, setResult] = useState('')

  const onSubmit = async (event) => {
    event.preventDefault()
    setResult('Sending...')

    const formData = new FormData(event.target)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setResult('Enquiry sent successfully.')
        event.target.reset()
        return
      }

      setResult(data.message || 'Unable to send enquiry right now.')
    } catch {
      setResult('Unable to send enquiry right now.')
    }
  }

  return (
    <section id="contact" className="py-16 lg:py-28 bg-lawn text-ivory border-t border-ivory/20" aria-labelledby="contactHeading">
      <div className="section-shell">

        <div className="mb-10">
          <p lang="hi" className="text-marigold font-semibold text-xl leading-relaxed mb-1">अपनी तारीख़ के लिए कॉल या WhatsApp करें</p>
          <h2 id="contactHeading" className="text-[2rem] sm:text-5xl leading-tight">
            Check your date
          </h2>
          <p className="mt-3 text-lg">Call us, or send your date and type of function using the form.</p>
        </div>

        <div className="grid md:grid-cols-[1fr_1.3fr] gap-10 lg:gap-16 items-start">

          <div>
            <h3 className="text-2xl mb-4">Venue details</h3>

            <Person role="Owner" name="Ram Singh" tel={OWNER_TEL} phone={OWNER_PHONE}>
              <img
                src="/resources/owner.webp"
                alt="Ram Singh — Owner"
                width={64} height={64}
                loading="lazy"
                className="w-16 h-16 rounded object-cover shrink-0"
              />
            </Person>
            <Person role="Manager" name="Vishnu Kumar Verma" tel={MANAGER_TEL} phone={MANAGER_PHONE} />

            <InfoRow label="Address">
              Gaytri Nagar Colony, Chandmari Chauraha,<br />
              Varanasi, Uttar Pradesh 221003<br />
              Landmark: near KGF Restaurant, Ring Road
            </InfoRow>

            <InfoRow label="Email">
              <a href={`mailto:${EMAIL}`} className="inline-block py-2 underline underline-offset-4 decoration-ivory/50 hover:text-marigold transition-colors">
                {EMAIL}
              </a>
            </InfoRow>

            <InfoRow label="Hours">
              Open daily, 9:00 AM to 10:00 PM
            </InfoRow>

            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-whatsapp text-ink font-semibold text-lg px-6 py-3 rounded hover:bg-ivory transition-colors"
            >
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-ivory text-ink rounded p-5 sm:p-8">
              <h3 className="text-2xl mb-5">Send an enquiry</h3>
              <form onSubmit={onSubmit}>
                <input type="hidden" name="access_key" value="488a230e-ec44-4733-952f-db000c11f0e2" />
                <input type="hidden" name="subject" value="New enquiry from The Heaven website" />
                <input type="hidden" name="from_name" value="The Heaven Website" />
                <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" autoComplete="off" />

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="fname" className={labelCls}>Name</label>
                    <input type="text" id="fname" name="name" placeholder="Your name" required className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="fphone" className={labelCls}>Phone</label>
                    <input type="tel" id="fphone" name="phone" placeholder="+91 XXXXX XXXXX" required className={inputCls} />
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="femail" className={labelCls}>Email (optional)</label>
                  <input type="email" id="femail" name="email" placeholder="your@email.com" className={inputCls} />
                </div>

                <div className="mb-4">
                  <label htmlFor="fevent" className={labelCls}>Event type (optional)</label>
                  <select id="fevent" name="event_type" className={inputCls}>
                    <option value="">Select event type…</option>
                    <option>Wedding / Shaadi</option>
                    <option>Engagement / Ring Ceremony</option>
                    <option>Reception</option>
                    <option>Sangeet / Mehendi</option>
                    <option>Birthday Party</option>
                    <option>Naming Ceremony / Namkaran</option>
                    <option>Kitty Party</option>
                    <option>Corporate Event</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label htmlFor="fdate" className={labelCls}>Preferred date (optional)</label>
                  <input type="date" id="fdate" name="preferred_date" className={inputCls} />
                </div>

                <div className="mb-5">
                  <label htmlFor="fmsg" className={labelCls}>Message (optional)</label>
                  <textarea
                    id="fmsg" name="message"
                    placeholder="Tell us about your event…"
                    rows={4}
                    className={`${inputCls} resize-y min-h-[110px]`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-marigold text-ink font-semibold text-lg py-3 rounded hover:bg-ink hover:text-ivory transition-colors"
                >
                  Send enquiry
                </button>

                <p className="mt-3 min-h-6" aria-live="polite">
                  {result}
                </p>
              </form>
            </div>

            <div>
              <iframe
                src="https://maps.google.com/maps?q=25.385217,82.972107&output=embed&z=16"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Map showing The Heaven Banquet Lawn, Chandmari Chauraha, Varanasi"
                className="w-full h-[300px] border-0 rounded block"
              />
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=25.385217,82.972107"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 py-2.5 font-semibold underline underline-offset-4 decoration-2 decoration-marigold hover:text-marigold transition-colors"
              >
                Get directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
