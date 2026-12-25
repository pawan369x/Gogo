import { Mountain, Clock, TrendingUp, CheckCircle2, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { StaggerCard, StaggerContainer } from '../components/MotionPrimitives'
import { COLORS, TREK_PACKAGES, getWhatsAppUrl } from '../data/gogoData'

export default function TrekkingPage() {
  return (
    <div style={{ backgroundColor: COLORS.bg, color: COLORS.cream }}>
      <PageHero
        badge="Guided Himalayan Trails"
        title="Trekking Around"
        highlight="Bir & Dhauladhar"
        subtitle="From half-day monastery & waterfall walks to multi-day Rajgundha and Barot ridge expeditions with certified local mountain guides."
        image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80"
        crumb="Trekking"
        ctaLabel="Book a Guided Trek"
        ctaTo="/contact"
      />

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <StaggerContainer className="grid gap-8 md:grid-cols-2">
          {TREK_PACKAGES.map((trek) => (
            <StaggerCard
              key={trek.id}
              className="group flex flex-col overflow-hidden rounded-3xl border transition-colors hover:border-[#70C7AB]/50"
              style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(249,235,209,0.1)' }}
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={trek.image}
                  alt={trek.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C141B] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{ backgroundColor: 'rgba(8,13,18,0.85)', color: COLORS.mint, border: '1px solid rgba(112,199,171,0.4)' }}
                  >
                    {trek.difficulty}
                  </span>
                  <span className="rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white">
                    Max {trek.altitude}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-2xl font-bold">{trek.title}</h3>
                    <div className="shrink-0 text-right">
                      <div className="text-lg font-bold" style={{ color: COLORS.mint }}>{trek.price}</div>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-4 text-xs" style={{ color: 'rgba(249,235,209,0.68)' }}>
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} style={{ color: COLORS.mint }} /> {trek.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <TrendingUp size={14} style={{ color: COLORS.mint }} /> {trek.altitude}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Mountain size={14} style={{ color: COLORS.mint }} /> Local Guide Included
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t pt-4 text-sm" style={{ borderColor: 'rgba(249,235,209,0.08)' }}>
                    {trek.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2.5" style={{ color: 'rgba(249,235,209,0.82)' }}>
                        <CheckCircle2 size={15} style={{ color: COLORS.mint }} /> {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex gap-3">
                  <a
                    href={getWhatsAppUrl(`Hi GOGO! I want to book the ${trek.title} (${trek.duration}).`)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-2xl py-3 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                    style={{ background: `linear-gradient(120deg, ${COLORS.red}, ${COLORS.redDark})`, textDecoration: 'none' }}
                  >
                    <MessageCircle size={15} /> Book Trek
                  </a>
                  <Link
                    to="/plan-trip"
                    className="flex items-center justify-center rounded-2xl border px-5 py-3 text-xs font-semibold transition-colors hover:bg-[#70C7AB]/15"
                    style={{ borderColor: 'rgba(112,199,171,0.4)', color: COLORS.mint, textDecoration: 'none' }}
                  >
                    Add to Plan
                  </Link>
                </div>
              </div>
            </StaggerCard>
          ))}
        </StaggerContainer>
      </section>
    </div>
  )
}
