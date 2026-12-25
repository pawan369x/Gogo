import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Phone, Mail, MapPin, Clock, MessageCircle, Send,
  CheckCircle2, ChevronDown,
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { FadeInUp, StaggerCard, StaggerContainer } from '../components/MotionPrimitives'
import { COLORS, CONTACT_EMAIL, PHONE_DISPLAY, PHONE_TEL, getWhatsAppUrl } from '../data/gogoData'

const FAQS = [
  {
    q: 'What is the best time for Paragliding in Bir Billing?',
    a: 'March to June and September to November offer the cleanest thermals and clearest Himalayan views. Flights operate daily weather-permitting.',
  },
  {
    q: 'Do you provide pickup from Kangra Airport or Pathankot?',
    a: 'Yes! Our Swift Dzire, Maruti Alto, and 7-seater Maruti Eeco cabs provide 24/7 pickups from Kangra (Gaggal), Pathankot, Dharamshala, Chandigarh, and Delhi.',
  },
  {
    q: 'Is prior experience needed for Tandem Paragliding?',
    a: 'Not at all. Your certified pilot handles the entire takeoff, flight, and landing. Just wear comfortable shoes and a light jacket.',
  },
]

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Tandem Paragliding',
    date: '',
    guests: '2',
    message: '',
  })
  const [sent, setSent] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  const quickWaMsg = `Hi GOGO Tour & Travel!
Name: ${form.name || 'Traveler'}
Phone: ${form.phone || 'Not provided'}
Service: ${form.service}
Date: ${form.date || 'Flexible'}
Guests: ${form.guests}
Message: ${form.message || 'Please share booking details.'}`

  return (
    <div style={{ backgroundColor: COLORS.bg, color: COLORS.cream }}>
      <PageHero
        badge="24/7 Local Bir Billing Desk"
        title="Contact & Instant"
        highlight="Booking"
        subtitle="Have a question about flight slots, taxi fares, or custom group packages? Reach our Bir Billing team directly or send a quick booking request below."
        image="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1400&q=80"
        crumb="Contact"
      />

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Info + Map + FAQ */}
          <div className="space-y-6 lg:col-span-5">
            <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {[
                {
                  icon: MessageCircle,
                  title: 'WhatsApp Instant Desk',
                  value: PHONE_DISPLAY,
                  sub: 'Fastest replies (under 5 mins)',
                  href: getWhatsAppUrl('Hi GOGO Tour & Travel! I have an inquiry.'),
                  accent: '#25D366',
                },
                {
                  icon: Phone,
                  title: 'Call Our Travel Desk',
                  value: PHONE_DISPLAY,
                  sub: 'Daily 6:00 AM – 10:00 PM IST',
                  href: `tel:${PHONE_TEL}`,
                  accent: COLORS.mint,
                },
                {
                  icon: Mail,
                  title: 'Email Inquiries',
                  value: CONTACT_EMAIL,
                  sub: 'For group & corporate retreats',
                  href: `mailto:${CONTACT_EMAIL}`,
                  accent: COLORS.mint,
                },
                {
                  icon: MapPin,
                  title: 'Bir Billing Office',
                  value: 'Near Landing Site, Bir Chowgan',
                  sub: 'Distt. Kangra, Himachal Pradesh 176077',
                  accent: COLORS.red,
                },
              ].map((card) => {
                const Icon = card.icon
                const Wrapper = card.href ? 'a' : 'div'
                return (
                  <StaggerCard
                    key={card.title}
                    className="rounded-3xl border transition-colors hover:border-[#70C7AB]/45"
                    style={{
                      backgroundColor: COLORS.surface,
                      borderColor: 'rgba(249,235,209,0.1)',
                    }}
                  >
                    <Wrapper
                      href={card.href}
                      target={card.href?.startsWith('http') ? '_blank' : undefined}
                      rel={card.href?.startsWith('http') ? 'noreferrer' : undefined}
                      className="flex items-start gap-4 p-5"
                      style={{ textDecoration: 'none' }}
                    >
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                        style={{ backgroundColor: 'rgba(255,255,255,0.04)', color: card.accent }}
                      >
                        <Icon size={21} />
                      </div>
                      <div>
                        <div className="text-xs font-medium" style={{ color: 'rgba(249,235,209,0.6)' }}>
                          {card.title}
                        </div>
                        <div className="mt-0.5 text-base font-bold" style={{ color: COLORS.cream }}>
                          {card.value}
                        </div>
                        <div className="mt-0.5 text-xs" style={{ color: 'rgba(249,235,209,0.55)' }}>
                          {card.sub}
                        </div>
                      </div>
                    </Wrapper>
                  </StaggerCard>
                )
              })}
            </StaggerContainer>

            {/* Hours & Map Card */}
            <FadeInUp
              delay={0.1}
              className="overflow-hidden rounded-3xl border"
              style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(249,235,209,0.1)' }}
            >
              <div className="flex items-center justify-between border-b px-6 py-4" style={{ borderColor: 'rgba(249,235,209,0.08)' }}>
                <span className="flex items-center gap-2 text-xs font-semibold" style={{ color: COLORS.mint }}>
                  <Clock size={14} /> Open All 7 Days
                </span>
                <span className="text-xs" style={{ color: 'rgba(249,235,209,0.6)' }}>
                  Bir Billing, HP
                </span>
              </div>
              <iframe
                title="Bir Billing Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=76.7050%2C32.0250%2C76.7450%2C32.0600&layer=mapnik"
                className="h-52 w-full border-0 opacity-85 grayscale contrast-125"
                loading="lazy"
              />
            </FadeInUp>

            {/* FAQ Accordion */}
            <FadeInUp delay={0.15} className="rounded-3xl border p-6" style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(249,235,209,0.1)' }}>
              <h3 className="mb-4 text-lg font-bold">Quick Answers</h3>
              <div className="space-y-2.5">
                {FAQS.map((f, idx) => {
                  const isOpen = openFaq === idx
                  return (
                    <div
                      key={f.q}
                      className="overflow-hidden rounded-2xl border"
                      style={{ borderColor: 'rgba(249,235,209,0.08)', backgroundColor: 'rgba(255,255,255,0.02)' }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left text-xs font-semibold sm:text-sm"
                      >
                        <span>{f.q}</span>
                        <ChevronDown
                          size={16}
                          className={`shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                          style={{ color: COLORS.mint }}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="px-4 pb-4 text-xs leading-relaxed" style={{ color: 'rgba(249,235,209,0.68)' }}>
                              {f.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>
            </FadeInUp>
          </div>

          {/* Right Column: Booking & Inquiry Form */}
          <div className="lg:col-span-7">
            <FadeInUp
              delay={0.08}
              className="rounded-3xl border p-6 sm:p-10"
              style={{
                background: 'linear-gradient(160deg, #0C141B 0%, #080D12 100%)',
                borderColor: 'rgba(112,199,171,0.3)',
              }}
            >
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
                Send a Message
              </span>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Book Your Adventure or Cab</h2>
              <p className="mt-2 text-sm" style={{ color: 'rgba(249,235,209,0.65)' }}>
                Fill in your details and our Bir Billing coordinator will confirm availability right away.
              </p>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 rounded-3xl border p-8 text-center"
                  style={{ backgroundColor: 'rgba(112,199,171,0.1)', borderColor: COLORS.mint }}
                >
                  <CheckCircle2 size={44} className="mx-auto" style={{ color: COLORS.mint }} />
                  <h3 className="mt-4 text-2xl font-bold">Inquiry Received!</h3>
                  <p className="mx-auto mt-2 max-w-md text-sm" style={{ color: 'rgba(249,235,209,0.75)' }}>
                    Thanks, <strong>{form.name || 'Traveler'}</strong>! Want even faster confirmation? Send this directly on WhatsApp.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={getWhatsAppUrl(quickWaMsg)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                      style={{ backgroundColor: '#25D366', textDecoration: 'none' }}
                    >
                      <MessageCircle size={17} /> Open in WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="cursor-pointer rounded-full border px-6 py-3 text-sm font-semibold"
                      style={{ borderColor: 'rgba(249,235,209,0.25)', color: COLORS.cream }}
                    >
                      Send Another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-medium" style={{ color: 'rgba(249,235,209,0.75)' }}>
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full rounded-2xl border bg-[#080D12] px-4 py-3.5 text-sm outline-none focus:border-[#70C7AB]"
                        style={{ borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-medium" style={{ color: 'rgba(249,235,209,0.75)' }}>
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-2xl border bg-[#080D12] px-4 py-3.5 text-sm outline-none focus:border-[#70C7AB]"
                        style={{ borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-medium" style={{ color: 'rgba(249,235,209,0.75)' }}>
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-2xl border bg-[#080D12] px-4 py-3.5 text-sm outline-none focus:border-[#70C7AB]"
                        style={{ borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-medium" style={{ color: 'rgba(249,235,209,0.75)' }}>
                        Service Needed *
                      </label>
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full rounded-2xl border bg-[#080D12] px-4 py-3.5 text-sm outline-none focus:border-[#70C7AB]"
                        style={{ borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
                      >
                        <option>Tandem Paragliding</option>
                        <option>Taxi &amp; Airport Transfer</option>
                        <option>Guided Trekking</option>
                        <option>Mountain Camping</option>
                        <option>Full Bir Billing Package</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-medium" style={{ color: 'rgba(249,235,209,0.75)' }}>
                        Preferred Travel Date
                      </label>
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full rounded-2xl border bg-[#080D12] px-4 py-3.5 text-sm outline-none focus:border-[#70C7AB]"
                        style={{ borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-medium" style={{ color: 'rgba(249,235,209,0.75)' }}>
                        Number of Guests
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={30}
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="w-full rounded-2xl border bg-[#080D12] px-4 py-3.5 text-sm outline-none focus:border-[#70C7AB]"
                        style={{ borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-medium" style={{ color: 'rgba(249,235,209,0.75)' }}>
                      Your Message / Pickup Details
                    </label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us your pickup point, preferred flight slot, or any questions..."
                      className="w-full rounded-2xl border bg-[#080D12] p-4 text-sm outline-none focus:border-[#70C7AB]"
                      style={{ borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <motion.button
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-4 text-sm font-semibold text-white"
                      style={{
                        background: `linear-gradient(120deg, ${COLORS.red}, ${COLORS.redDark})`,
                        boxShadow: '0 10px 28px rgba(239,30,36,0.32)',
                      }}
                    >
                      <Send size={16} /> Submit Booking Request
                    </motion.button>

                    <a
                      href={getWhatsAppUrl(quickWaMsg)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-2xl border px-6 py-4 text-sm font-semibold transition-colors hover:bg-[#25D366]/15"
                      style={{ borderColor: 'rgba(37,211,102,0.45)', color: '#25D366', textDecoration: 'none' }}
                    >
                      <MessageCircle size={17} /> Send via WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </FadeInUp>
          </div>
        </div>
      </section>
    </div>
  )
}
