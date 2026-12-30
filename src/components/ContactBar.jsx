import { OWNER_TEL, WA_URL } from '../contact.js'

export default function ContactBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 gap-3 bg-dark border-t border-gold/40 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
      <a href={OWNER_TEL} className="min-h-12 flex items-center justify-center rounded bg-gold text-dark font-bold text-sm">
        Call
      </a>
      <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="min-h-12 flex items-center justify-center rounded bg-[#25D366] text-dark font-bold text-sm">
        WhatsApp
      </a>
    </div>
  )
}
