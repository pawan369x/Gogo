import { useEffect, useRef, useState } from 'react'
import { BadgeCheck, Clock, MapPin, MessageCircle, Phone, Star } from 'lucide-react'
import { getWhatsAppUrl } from '../data/gogoData'

type Review = {
  name: string
  city: string
  trip: string
  route: string
  timeAgo: string
  text: string
  stars: number
}

const REVIEWS: Review[] = [
  {
    name: 'Aarav Sharma',
    city: 'New Delhi',
    trip: 'Tandem Paragliding + GoPro 4K',
    route: 'Billing Takeoff (2,400m)',
    timeAgo: '2 days ago',
    text: 'First time flying from 2,400m at Billing and I was super nervous, but my pilot made the takeoff effortless. The sunset glide and GoPro 4K footage were unreal.',
    stars: 5,
  },
  {
    name: 'Priya & Rohit Verma',
    city: 'Chandigarh',
    trip: 'Kangra Airport Taxi (Swift Dzire)',
    route: 'Gaggal Airport → Bir Chowgan',
    timeAgo: '5 days ago',
    text: 'Driver bhaiya was already waiting before our flight landed. Super smooth drive on the mountain turns, clean car, and zero hidden charges.',
    stars: 5,
  },
  {
    name: 'Kabir Mehta',
    city: 'Bengaluru',
    trip: 'Rajgundha Trek & Bonfire Camp',
    route: 'Rajgundha Valley (2,650m)',
    timeAgo: '1 week ago',
    text: 'Did the 2D/1N Rajgundha trek with GOGO. Cozy alpine tents, hot home-cooked Himachali dinner by the bonfire, and a clear stargazing sky.',
    stars: 5,
  },
  {
    name: 'Neha Kapoor',
    city: 'Gurugram',
    trip: 'Group Tour (7-Seater Eeco)',
    route: 'Pathankot → Bir → Barot',
    timeAgo: '2 weeks ago',
    text: 'Six of us traveled together with heavy backpacks in their 7-seater Eeco. Punctual 5 AM pickups and instant, honest quotes on WhatsApp.',
    stars: 5,
  },
]

export default function TestimonialScroll() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const [activeSlide, setActiveSlide] = useState(1)

  const totalSlides = REVIEWS.length + 1

  useEffect(() => {
    let raf = 0

    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const section = sectionRef.current
        const track = trackRef.current
        if (!section || !track) return

        const rect = section.getBoundingClientRect()
        const total = section.offsetHeight - window.innerHeight
        const progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0

        const maxX = Math.max(0, track.scrollWidth - window.innerWidth)
        track.style.transform = `translate3d(${-progress * maxX}px, 0, 0)`

        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress})`
        }

        const nextSlide = Math.min(
          totalSlides,
          Math.max(1, Math.round(progress * (totalSlides - 1)) + 1),
        )
        setActiveSlide((prev) => (prev === nextSlide ? prev : nextSlide))
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [totalSlides])

  return (
    <section ref={sectionRef} id="testimonials" className="relative h-[320vh] bg-[#0A0F14]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        {/* Heading + Live Status Bar */}
        <div className="flex flex-col justify-between gap-5 px-6 pb-8 md:flex-row md:items-end md:px-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#70C7AB]/30 bg-[#70C7AB]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#70C7AB]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#70C7AB] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#70C7AB]" />
              </span>
              Live Traveler Feedback
            </div>
            <h2 className="mt-3 text-4xl font-bold text-[#F9EBD1] md:text-6xl">
              What our travelers
              <span className="text-[#EF1E24]"> say about us</span>
            </h2>
            <p className="mt-2.5 text-sm text-white/60">
              Scroll down to explore verified Bir Billing trips ↓
            </p>
          </div>

          <div className="flex items-center gap-4 self-start rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur md:self-auto">
            <div className="flex items-center gap-1.5 text-[#70C7AB]">
              <Star size={16} fill="#70C7AB" />
              <span className="text-lg font-bold text-[#F9EBD1]">4.9</span>
            </div>
            <div className="h-6 w-px bg-white/10" />
            <div className="text-xs text-white/70">
              <p className="font-semibold text-[#F9EBD1]">1,200+ Happy Travelers</p>
              <p className="text-white/50">
                Card {String(activeSlide).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </p>
            </div>
          </div>
        </div>

        {/* Cards track — moves left on scroll */}
        <div
          ref={trackRef}
          className="flex w-max gap-6 px-6 will-change-transform md:px-16"
        >
          {REVIEWS.map((r, i) => (
            <article
              key={r.name}
              className="flex h-[355px] w-[84vw] shrink-0 flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition-colors duration-300 hover:border-[#70C7AB]/45 hover:bg-white/[0.06] md:w-[520px] md:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#70C7AB]/30 bg-[#70C7AB]/10 px-3 py-1 text-[11px] font-semibold text-[#70C7AB]">
                    {r.trip}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-white/55">
                    <Clock size={12} className="text-[#70C7AB]" />
                    {r.timeAgo}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="text-xl tracking-widest text-[#70C7AB]">
                    {'★'.repeat(r.stars)}
                    <span className="text-white/20">
                      {'★'.repeat(5 - r.stars)}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#70C7AB]/90">
                    <BadgeCheck size={14} />
                    Verified Trip
                  </span>
                </div>

                <p className="mt-4 text-base leading-relaxed text-white/90 md:text-lg">
                  “{r.text}”
                </p>
              </div>

              <div className="flex items-center gap-3.5 border-t border-white/10 pt-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#70C7AB] text-base font-bold text-[#0A0F14]">
                  {r.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-[#F9EBD1]">{r.name}</p>
                  <p className="flex items-center gap-1 truncate text-xs text-white/55">
                    <MapPin size={11} className="shrink-0 text-[#70C7AB]" />
                    {r.city} · {r.route}
                  </p>
                </div>
                <span className="ml-auto shrink-0 text-xs font-semibold uppercase tracking-widest text-white/30">
                  {String(i + 1).padStart(2, '0')} / {String(REVIEWS.length).padStart(2, '0')}
                </span>
              </div>
            </article>
          ))}

          {/* Last card — booking CTA */}
          <article className="flex h-[355px] w-[84vw] shrink-0 flex-col items-start justify-center rounded-3xl bg-[#70C7AB] p-8 md:w-[520px]">
            <span className="rounded-full bg-[#0A0F14]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0A0F14]">
              24/7 Local Bir Desk
            </span>
            <h3 className="mt-3 text-3xl font-bold text-[#0A0F14] md:text-4xl">
              Your next trip?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#0A0F14]/80 md:text-base">
              Bir Billing taxi, paragliding, trekking &amp; camping — book with
              a single call or instant WhatsApp quote.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="tel:+918278886495"
                className="inline-flex items-center gap-2 rounded-full bg-[#EF1E24] px-6 py-3 text-sm font-semibold text-white transition hover:scale-105"
              >
                <Phone size={15} />
                Call: 82788 86495
              </a>
              <a
                href={getWhatsAppUrl('Hi GOGO! I want to book a trip in Bir Billing.')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A0F14] px-6 py-3 text-sm font-semibold text-[#F9EBD1] transition hover:scale-105"
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
            </div>
          </article>
        </div>

        {/* Progress bar */}
        <div className="mx-6 mt-8 h-1 overflow-hidden rounded-full bg-white/10 md:mx-16">
          <div
            ref={progressRef}
            className="h-full origin-left bg-[#EF1E24]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </section>
  )
}
