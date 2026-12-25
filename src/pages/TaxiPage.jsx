import { Link } from 'react-router-dom'
import { Car, CheckCircle2, Clock, MapPin, MessageCircle, Users, ArrowUpRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import { FadeInUp, StaggerCard, StaggerContainer } from '../components/MotionPrimitives'
import { COLORS, TAXI_FLEET, TAXI_ROUTES, getWhatsAppUrl } from '../data/gogoData'

export default function TaxiPage() {
  return (
    <div style={{ backgroundColor: COLORS.bg, color: COLORS.cream }}>
      <PageHero
        badge="Tour, Travel & Taxi"
        title="Hill-Ready Cabs &"
        highlight="Local Transfers"
        subtitle="Clean, well-maintained vehicles with experienced Bir Billing drivers for takeoff drops, airport pickups, and full Himachal tours."
        image="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1400&q=80"
        crumb="Taxi & Fleet"
        ctaLabel="Book a Cab Now"
        ctaTo="/contact"
      />

      {/* Fleet Cards */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <FadeInUp className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
            Our Fleet
          </span>
          <h2 className="mt-2 text-3xl font-bold">Choose Your Ride</h2>
        </FadeInUp>

        <StaggerContainer className="grid gap-8 lg:grid-cols-3">
          {TAXI_FLEET.map((car) => (
            <StaggerCard
              key={car.id}
              className="group flex flex-col overflow-hidden rounded-3xl border transition-colors hover:border-[#70C7AB]/50"
              style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(249,235,209,0.1)' }}
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C141B] via-transparent to-transparent" />
                <span
                  className="absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold"
                  style={{ backgroundColor: 'rgba(8,13,18,0.85)', color: COLORS.mint, border: '1px solid rgba(112,199,171,0.4)' }}
                >
                  {car.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold">{car.name}</h3>
                    <span className="flex items-center gap-1 text-xs font-medium" style={{ color: COLORS.mint }}>
                      <Users size={14} /> {car.seats}
                    </span>
                  </div>
                  <p className="mt-1 text-xs" style={{ color: 'rgba(249,235,209,0.65)' }}>
                    {car.idealFor}
                  </p>

                  <div className="mt-5 flex items-baseline justify-between rounded-2xl border p-4" style={{ borderColor: 'rgba(249,235,209,0.08)', backgroundColor: 'rgba(255,255,255,0.02)' }}>
                    <div>
                      <div className="text-[11px] uppercase" style={{ color: 'rgba(249,235,209,0.55)' }}>Full Day</div>
                      <div className="text-xl font-bold" style={{ color: COLORS.mint }}>{car.ratePerDay}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] uppercase" style={{ color: 'rgba(249,235,209,0.55)' }}>Local Transfer</div>
                      <div className="text-sm font-semibold">{car.baseTransfer}</div>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm">
                    {car.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5" style={{ color: 'rgba(249,235,209,0.8)' }}>
                        <CheckCircle2 size={15} style={{ color: COLORS.mint }} /> {f}
                      </li>
                    ))}
                    <li className="flex items-center gap-2.5" style={{ color: 'rgba(249,235,209,0.8)' }}>
                      <Car size={15} style={{ color: COLORS.mint }} /> Luggage: {car.luggage}
                    </li>
                  </ul>
                </div>

                <div className="mt-6 flex gap-2.5">
                  <a
                    href={getWhatsAppUrl(`Hi GOGO! I want to book ${car.name} (${car.seats}) in Bir Billing.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-2xl py-3 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                    style={{ background: `linear-gradient(120deg, ${COLORS.red}, ${COLORS.redDark})`, textDecoration: 'none' }}
                  >
                    <MessageCircle size={15} /> Book on WhatsApp
                  </a>
                  <Link
                    to="/plan-trip"
                    className="flex items-center justify-center rounded-2xl border px-4 py-3 text-xs font-semibold transition-colors hover:bg-[#70C7AB]/15"
                    style={{ borderColor: 'rgba(112,199,171,0.4)', color: COLORS.mint, textDecoration: 'none' }}
                  >
                    Add to Trip
                  </Link>
                </div>
              </div>
            </StaggerCard>
          ))}
        </StaggerContainer>
      </section>

      {/* Popular Routes Table */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <FadeInUp
          className="rounded-3xl border p-6 sm:p-10"
          style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(112,199,171,0.22)' }}
        >
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
                Fixed Transparent Fares
              </span>
              <h2 className="mt-1 text-2xl font-bold sm:text-3xl">Popular Taxi Routes</h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold"
              style={{ color: COLORS.mint, textDecoration: 'none' }}
            >
              Need Custom Route? <ArrowUpRight size={15} />
            </Link>
          </div>

          <StaggerContainer className="grid gap-3">
            {TAXI_ROUTES.map((r) => (
              <StaggerCard
                key={`${r.from}-${r.to}`}
                className="flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center"
                style={{ backgroundColor: 'rgba(255,255,255,0.02)', borderColor: 'rgba(249,235,209,0.08)' }}
              >
                <div className="flex items-center gap-3">
                  <MapPin size={18} style={{ color: COLORS.mint }} />
                  <div>
                    <div className="text-sm font-semibold">
                      {r.from} → {r.to}
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-xs" style={{ color: 'rgba(249,235,209,0.6)' }}>
                      <span style={{ color: COLORS.mint }}>{r.distance}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {r.time}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span className="text-sm font-bold" style={{ color: COLORS.mint }}>
                    {r.price}
                  </span>
                  <a
                    href={getWhatsAppUrl(`Hi GOGO! I need a cab from ${r.from} to ${r.to}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors hover:bg-[#70C7AB]/15"
                    style={{ borderColor: 'rgba(112,199,171,0.35)', color: COLORS.cream, textDecoration: 'none' }}
                  >
                    Book
                  </a>
                </div>
              </StaggerCard>
            ))}
          </StaggerContainer>
        </FadeInUp>
      </section>
    </div>
  )
}
