import { OWNER_TEL, WA_URL } from '../contact.js'

export default function ContactBar() {
  return (
    <nav aria-label="Call or WhatsApp" className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 gap-3 bg-night border-t border-ivory/20 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
      <a href={OWNER_TEL} className="min-h-12 flex items-center justify-center rounded bg-marigold text-ink font-semibold text-lg">
        Call
      </a>
      <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="min-h-12 flex items-center justify-center rounded bg-whatsapp text-ink font-semibold text-lg">
        WhatsApp
      </a>
    </nav>
  )
}
