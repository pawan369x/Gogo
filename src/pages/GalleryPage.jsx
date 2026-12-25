import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Play, Image as ImageIcon, X, Maximize2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import { EASE_OUT } from '../components/MotionPrimitives'
import { COLORS, GALLERY_ITEMS } from '../data/gogoData'

const CATEGORIES = ['All', 'Paragliding', 'Trekking', 'Camping', 'Taxi & Fleet']

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [lightboxItem, setLightboxItem] = useState(null)

  const filtered =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory)

  return (
    <div style={{ backgroundColor: COLORS.bg, color: COLORS.cream }}>
      <PageHero
        badge="Visual Stories from Bir Billing"
        title="Our Adventure"
        highlight="Gallery"
        subtitle="Real road clips, sky-high paragliding moments, Dhauladhar ridge treks, and starlit mountain camps."
        image="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=80"
        crumb="Gallery"
      />

      <section className="mx-auto max-w-7xl px-6 pb-24">
        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat
            return (
              <motion.button
                key={cat}
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedCategory(cat)}
                className="cursor-pointer rounded-full border px-5 py-2.5 text-xs font-semibold transition-colors"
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

        {/* Media Grid */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 10 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                whileHover={{
                  y: -7,
                  scale: 1.015,
                  transition: { type: 'spring', stiffness: 320, damping: 22 },
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setLightboxItem(item)}
                className="group relative cursor-pointer overflow-hidden rounded-3xl border transition-colors hover:border-[#70C7AB]/60"
                style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(249,235,209,0.1)' }}
              >
                <div className="relative h-72 overflow-hidden">
                  {item.type === 'video' ? (
                    <video
                      src={item.src}
                      muted
                      loop
                      playsInline
                      autoPlay
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}

                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(180deg, rgba(8,13,18,0.15) 0%, rgba(8,13,18,0.88) 100%)' }}
                  />

                  <span
                    className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md"
                    style={{ backgroundColor: 'rgba(8,13,18,0.78)', color: COLORS.mint, border: '1px solid rgba(112,199,171,0.35)' }}
                  >
                    {item.type === 'video' ? <Play size={11} /> : <ImageIcon size={11} />}
                    {item.category}
                  </span>

                  <span
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100"
                    style={{ backgroundColor: 'rgba(8,13,18,0.8)', color: COLORS.cream }}
                  >
                    <Maximize2 size={15} />
                  </span>

                  <div className="absolute bottom-4 left-5 right-5">
                    <h3 className="text-base font-semibold leading-snug">{item.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border bg-[#0C141B] shadow-2xl"
              style={{ borderColor: 'rgba(112,199,171,0.3)' }}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close preview"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#EF1E24]"
              >
                <X size={18} />
              </button>

              {lightboxItem.type === 'video' ? (
                <video src={lightboxItem.src} controls autoPlay className="max-h-[75vh] w-full bg-black object-contain" />
              ) : (
                <img src={lightboxItem.src} alt={lightboxItem.title} className="max-h-[75vh] w-full bg-black object-contain" />
              )}

              <div className="flex items-center justify-between px-6 py-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: COLORS.mint }}>
                    {lightboxItem.category}
                  </div>
                  <div className="text-base font-semibold">{lightboxItem.title}</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
