import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Search, MessageCircle, ArrowUpRight, HelpCircle } from 'lucide-react'
import PageHero from '../components/PageHero'
import { FadeInUp, EASE_OUT } from '../components/MotionPrimitives'
import { COLORS, FAQ_ITEMS, getWhatsAppUrl } from '../data/gogoData'

const CATEGORIES = ['All', 'Paragliding', 'Taxi & Transfers', 'Trekking', 'Camping', 'Booking & Safety']

export default function FaqPage() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState(FAQ_ITEMS[0]?.id || null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return FAQ_ITEMS.filter((item) => {
      const matchCat = category === 'All' || item.category === category
      const matchQuery =
        !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
      return matchCat && matchQuery
    })
  }, [category, query])

  return (
    <div style={{ backgroundColor: COLORS.bg, color: COLORS.cream }}>
      <PageHero
        badge="Answers Before You Fly"
        title="Frequently Asked"
        highlight="Questions"
        subtitle="Everything you need to know about Bir Billing paragliding, taxi fares, guided treks, camping gear, and weather policies."
        image="https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=1400&q=80"
        crumb="FAQ"
      />

      <section className="mx-auto max-w-5xl px-6 pb-24">
        {/* Search & Filter */}
        <FadeInUp className="mb-8 space-y-5">
          <div className="relative">
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
              style={{ color: COLORS.mint }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g. airport, weight, GoPro, weather, Baijnath)..."
              className="w-full rounded-2xl border bg-[#0C141B] py-3.5 pl-12 pr-4 text-sm outline-none transition-colors focus:border-[#70C7AB]"
              style={{ borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat
              return (
                <motion.button
                  key={cat}
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setCategory(cat)}
                  className="cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: active ? COLORS.mint : 'rgba(255,255,255,0.03)',
                    borderColor: active ? COLORS.mint : 'rgba(249,235,209,0.14)',
                    color: active ? '#080D12' : COLORS.cream,
                  }}
                >
                  {cat}
                </motion.button>
              )
            })}
          </div>
        </FadeInUp>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              filtered.map((item, idx) => {
                const isOpen = openId === item.id
                return (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.2), ease: EASE_OUT }}
                    className="overflow-hidden rounded-3xl border transition-colors"
                    style={{
                      backgroundColor: COLORS.surface,
                      borderColor: isOpen ? 'rgba(112,199,171,0.45)' : 'rgba(249,235,209,0.1)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left sm:p-6"
                    >
                      <div>
                        <span
                          className="mb-1.5 inline-block text-[10px] font-semibold uppercase tracking-wider"
                          style={{ color: COLORS.mint }}
                        >
                          {item.category}
                        </span>
                        <h3 className="text-sm font-semibold sm:text-base" style={{ color: COLORS.cream }}>
                          {item.q}
                        </h3>
                      </div>
                      <ChevronDown
                        size={19}
                        className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                        style={{ color: COLORS.mint }}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <div
                            className="border-t px-5 py-4 text-xs leading-relaxed sm:px-6 sm:text-sm"
                            style={{
                              borderColor: 'rgba(249,235,209,0.08)',
                              color: 'rgba(249,235,209,0.75)',
                            }}
                          >
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              })
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-3xl border p-10 text-center"
                style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(249,235,209,0.1)' }}
              >
                <HelpCircle size={32} className="mx-auto" style={{ color: COLORS.mint }} />
                <p className="mt-3 text-sm" style={{ color: 'rgba(249,235,209,0.7)' }}>
                  No matching question found. Ask us directly on WhatsApp!
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <FadeInUp delay={0.1} className="mt-14">
          <div
            className="flex flex-col items-start justify-between gap-6 rounded-3xl border p-8 sm:flex-row sm:items-center"
            style={{
              background: 'linear-gradient(120deg, rgba(112,199,171,0.14), rgba(12,20,27,0.95) 60%, rgba(239,30,36,0.14))',
              borderColor: 'rgba(112,199,171,0.3)',
            }}
          >
            <div>
              <h3 className="text-xl font-bold sm:text-2xl">Still have a question?</h3>
              <p className="mt-1 text-xs sm:text-sm" style={{ color: 'rgba(249,235,209,0.72)' }}>
                Our Bir Billing team replies in under 5 minutes on WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl('Hi GOGO Tour & Travel! I have a question about Bir Billing.')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold text-white sm:text-sm"
                style={{ backgroundColor: '#25D366', textDecoration: 'none' }}
              >
                <MessageCircle size={16} /> Ask on WhatsApp
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border px-6 py-3 text-xs font-semibold sm:text-sm"
                style={{ borderColor: 'rgba(112,199,171,0.45)', color: COLORS.mint, textDecoration: 'none' }}
              >
                Contact Page <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </FadeInUp>
      </section>
    </div>
  )
}
