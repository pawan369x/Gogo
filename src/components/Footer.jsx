import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, MessageCircle, ArrowUpRight } from 'lucide-react'
import { COLORS, CONTACT_EMAIL, PHONE_DISPLAY, PHONE_TEL, getWhatsAppUrl } from '../data/gogoData'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: '#060A0E',
        borderColor: 'rgba(112,199,171,0.18)',
        color: COLORS.cream,
      }}
    >
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center">
              <img src="GoGo-transparent.png" alt="GOGO Tour & Travel" className="h-14 w-auto object-contain" />
            </Link>
            <p className="mt-4 max-w-sm text-xs leading-relaxed sm:text-sm" style={{ color: 'rgba(249,235,209,0.65)' }}>
              Bir Billing’s trusted local travel desk for hill taxis, tandem paragliding, guided Dhauladhar treks,
              and starlit mountain camping.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={getWhatsAppUrl('Hi GOGO Tour & Travel!')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors hover:bg-[#25D366]/15"
                style={{ borderColor: 'rgba(37,211,102,0.4)', color: '#25D366', textDecoration: 'none' }}
              >
                <MessageCircle size={14} /> WhatsApp Desk
              </a>
              <Link
                to="/plan-trip"
                className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors hover:bg-[#70C7AB]/15"
                style={{ borderColor: 'rgba(112,199,171,0.4)', color: COLORS.mint, textDecoration: 'none' }}
              >
                Plan Trip <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm" style={{ color: 'rgba(249,235,209,0.72)' }}>
              <li><Link to="/taxi" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Tour, Travel &amp; Taxi</Link></li>
              <li><Link to="/paragliding" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Tandem Paragliding</Link></li>
              <li><Link to="/trekking" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Guided Trekking</Link></li>
              <li><Link to="/camping" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Mountain Camping</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm" style={{ color: 'rgba(249,235,209,0.72)' }}>
              <li><Link to="/" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Home</Link></li>
              <li><Link to="/gallery" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Gallery</Link></li>
              <li><Link to="/plan-trip" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Plan Trip</Link></li>
              <li><Link to="/faq" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
              Reach Us
            </h4>
            <ul className="mt-4 space-y-3 text-xs sm:text-sm" style={{ color: 'rgba(249,235,209,0.72)' }}>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: COLORS.mint }} />
                <span>Near Landing Site, Bir Chowgan, Distt. Kangra, HP 176077</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="shrink-0" style={{ color: COLORS.mint }} />
                <a href={`tel:${PHONE_TEL}`} className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>{PHONE_DISPLAY}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="shrink-0" style={{ color: COLORS.mint }} />
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>{CONTACT_EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 flex flex-col items-center justify-between gap-3 border-t pt-6 text-xs sm:flex-row"
          style={{ borderColor: 'rgba(249,235,209,0.08)', color: 'rgba(249,235,209,0.5)' }}
        >
          <span>© {CURRENT_YEAR} GOGO Tour &amp; Travel. All rights reserved.</span>
          <span>Bir Billing, Himachal Pradesh</span>
        </div>
      </div>
    </footer>
  )
}
