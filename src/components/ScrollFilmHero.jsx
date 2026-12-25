import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, MapPin } from 'lucide-react'
import { COLORS } from '../data/gogoData'

// Exact 600-frame progression from Gogo-v3:
// 0-115: Tyre detail -> 115-235: Door approach -> 235-355: Driver cockpit
// 355-470: Seat & interior -> 470-599: Car drives into Bir Landing Site
const STOPS = [
  0, 16, 32, 53, 74, 93, 111, 129, 149, 170, 187, 204, 224, 240, 251, 267, 293,
  319, 343, 370, 392, 411, 430, 448, 467, 486, 505, 525, 545, 572, 599,
]
const ANIM_SPAN = 2400
const SCROLL_SPAN = 2400 // Zero dead gap: next section opens immediately as soon as car finishes driving

const CHAPTERS = [
  { min: 0, max: 20, tag: '01 • Wheels', title: 'All-Terrain Hill Grip' },
  { min: 20, max: 40, tag: '02 • Exterior', title: 'Step Inside the Ride' },
  { min: 40, max: 60, tag: '03 • Cockpit', title: 'Experienced Hill Driver' },
  { min: 60, max: 78, tag: '04 • Cabin', title: 'Plush Valley Comfort' },
  { min: 78, max: 101, tag: '05 • Drive', title: 'Arriving at Bir Landing' },
]

const limit = (n, a = 0, b = 1) => Math.max(a, Math.min(n, b))

export default function ScrollFilmHero() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const [scrollPct, setScrollPct] = useState(0)

  const activeChapter =
    CHAPTERS.find((c) => scrollPct >= c.min && scrollPct < c.max) || CHAPTERS[CHAPTERS.length - 1]

  useEffect(() => {
    const canvas = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    const low = navigator.deviceMemory && navigator.deviceMemory <= 4
    const mobile = window.matchMedia('(max-width: 639px)').matches
    const radius = mobile ? (low ? 10 : 16) : (low ? 18 : 30)
    const cache = new Map()
    const pending = new Set()

    let point = 0
    let direction = 1
    let last = -1
    let position = 0
    let target = 0
    let clock = 0
    let raf = 0
    let disposed = false

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const maxIndex = STOPS.length - 1
    const stepSize = ANIM_SPAN / maxIndex

    function paint() {
      let best = cache.has(last) ? Math.abs(point - last) : Infinity
      let pick = last
      for (const [i, img] of cache) {
        if (img && Math.abs(point - i) < best) {
          best = Math.abs(point - i)
          pick = i
        }
      }
      if (pick !== last && cache.get(pick)) {
        ctx.drawImage(cache.get(pick), 0, 0)
        last = pick
      }
    }

    function pump() {
      if (disposed) return
      const concurrentLimit = mobile ? (low ? 3 : 5) : (low ? 6 : 12)
      for (let d = 0; d <= radius * 2 && pending.size < concurrentLimit; d++) {
        const n = point + direction * (d % 2 ? 1 : -1) * Math.ceil(d / 2)
        if (n < 0 || n > 599 || cache.has(n) || pending.has(n)) continue
        pending.add(n)
        const img = new Image()
        img.decoding = 'async'
        if (n === 0) img.fetchPriority = 'high'
        img.src = `frames/${String(n).padStart(3, '0')}.webp`
        img
          .decode()
          .then(() => {
            pending.delete(n)
            if (disposed) return
            if (Math.abs(n - point) <= radius + 6) {
              cache.set(n, img)
              wake()
            }
            pump()
          })
          .catch(() => {
            pending.delete(n)
            if (disposed) return
            cache.set(n, null)
            wake()
            pump()
          })
      }
    }

    function render(p) {
      const clamped = limit(p, 0, ANIM_SPAN)
      const k = Math.min(maxIndex - 1, Math.floor(clamped / stepSize))
      const t = clamped / stepSize - k
      const n = Math.round(STOPS[k] + (STOPS[k + 1] - STOPS[k]) * t)
      if (n !== point) direction = Math.sign(n - point)
      point = n
      for (const i of cache.keys()) {
        if (Math.abs(i - point) > radius + 6) cache.delete(i)
      }
      paint()
      pump()
    }

    function tick(now) {
      if (disposed) return
      const dt = clock ? Math.min(33, now - clock) : 16
      clock = now
      const diff = target - position
      const advance = diff * (1 - Math.exp(-dt / 45))

      position += advance
      if (Math.abs(target - position) < 0.8 || reduce.matches) position = target
      render(position)

      if (position !== target) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
        clock = 0
      }
    }

    function wake() {
      if (!raf && !disposed) raf = requestAnimationFrame(tick)
    }

    function getSectionScroll() {
      const rect = section.getBoundingClientRect()
      return limit(-rect.top, 0, ANIM_SPAN)
    }

    function track() {
      const current = getSectionScroll()
      target = current
      setScrollPct(Math.round((current / ANIM_SPAN) * 100))
      wake()
    }

    position = getSectionScroll()
    target = position
    render(position)
    track()

    window.addEventListener('scroll', track, { passive: true })
    return () => {
      disposed = true
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', track)
      cache.clear()
      pending.clear()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{ height: `calc(100dvh + ${SCROLL_SPAN}px)` }}
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-black">
        {/* Full-bleed Taxi Canvas */}
        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          aria-label="Scroll to move through the taxi footage"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: 'min(100vw, 177.7778dvh)',
            height: 'min(100dvh, 56.25vw)',
            aspectRatio: '16 / 9',
            backgroundImage: 'url(frames/000.webp)',
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            touchAction: 'pan-y',
          }}
        />

        {/* Subtle Logo-Matched Red + Dark Edge Shade (center stays crystal clear) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 12% 88%, rgba(239,30,36,0.3), transparent 44%), radial-gradient(circle at 90% 85%, rgba(112,199,171,0.1), transparent 36%), linear-gradient(180deg, rgba(8,13,18,0.4) 0%, transparent 18%, transparent 72%, rgba(8,13,18,0.82) 100%)',
          }}
        />

        {/* Clean Borderless Floating Editorial Caption (No Box / No Card) */}
        <div className="absolute inset-x-0 bottom-6 mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 sm:bottom-9 sm:flex-row sm:items-end">
          <div style={{ textShadow: '0 2px 18px rgba(0,0,0,0.85)' }}>
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: COLORS.mint }}>
              <MapPin size={12} /> Bir Billing • GOGO Taxi
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.tag}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-1.5"
              >
                <div className="text-xs font-semibold tracking-wider uppercase" style={{ color: '#FF6B6F' }}>
                  {activeChapter.tag}
                </div>
                <h1 className="mt-0.5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl" style={{ color: COLORS.cream }}>
                  {activeChapter.title}
                </h1>
              </motion.div>
            </AnimatePresence>

            <div className="mt-3.5 flex items-center gap-2.5">
              <Link
                to="/plan-trip"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                style={{
                  background: `linear-gradient(120deg, ${COLORS.red}, ${COLORS.redDark})`,
                  boxShadow: '0 8px 24px rgba(239,30,36,0.4)',
                  textDecoration: 'none',
                }}
              >
                Plan Trip <ArrowUpRight size={13} />
              </Link>
              <Link
                to="/taxi"
                className="inline-flex items-center rounded-full border px-4 py-2 text-xs font-semibold backdrop-blur-sm transition-colors hover:bg-[#70C7AB]/20"
                style={{
                  borderColor: 'rgba(112,199,171,0.55)',
                  color: COLORS.mint,
                  textDecoration: 'none',
                }}
              >
                Taxi Fares
              </Link>
            </div>
          </div>

          {/* Right Compact Scroll Indicator + Beat Dots */}
          <div className="pointer-events-none flex items-center gap-3 self-end">
            <div
              className="flex items-center gap-2 text-[11px] font-medium"
              style={{
                color: COLORS.cream,
                textShadow: '0 2px 10px rgba(0,0,0,0.8)',
              }}
            >
              <ChevronDown size={14} className="animate-bounce" style={{ color: COLORS.mint }} />
              <span>Scroll ({scrollPct}%)</span>
            </div>

            <div className="hidden items-center gap-1.5 sm:flex">
              {CHAPTERS.map((c) => {
                const isActive = c.tag === activeChapter.tag
                return (
                  <span
                    key={c.tag}
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{
                      width: isActive ? 24 : 8,
                      backgroundColor: isActive ? COLORS.red : 'rgba(249,235,209,0.35)',
                    }}
                  />
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
