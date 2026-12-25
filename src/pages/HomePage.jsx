import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight, Car, Mountain, Tent, Wind, ShieldCheck,
  MapPin, Star, Clock, Users, CheckCircle2, MessageCircle, Compass,
} from 'lucide-react'
import { COLORS, TAXI_FLEET, getWhatsAppUrl } from '../data/gogoData'
import { EASE_OUT, FadeInUp, StaggerCard, StaggerContainer } from '../components/MotionPrimitives'

const services = [
  {
    title: 'Tour, Travel & Taxi',
    desc: 'Reliable hill-ready cabs — Swift Dzire, Maruti Alto & 7-Seater Eeco for Bir Billing, Dharamshala, Airport & outstation.',
    to: '/taxi',
    icon: Car,
    tag: 'Main Service',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Tandem Paragliding',
    desc: 'Fly from Asia’s #1 paragliding site at 2,400m Billing Takeoff with certified pilots & GoPro 4K flight footage.',
    to: '/paragliding',
    icon: Wind,
    tag: '2,400m Takeoff',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Guided Trekking',
    desc: 'Explore Rajgundha Valley, Hanumangarh Peak, and hidden waterfall trails with experienced local mountain guides.',
    to: '/trekking',
    icon: Mountain,
    tag: '4 Curated Trails',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Mountain Camping',
    desc: 'Bonfire nights, stargazing, Himachali meals, and cozy alpine tents or luxury domes under the Dhauladhar sky.',
    to: '/camping',
    icon: Tent,
    tag: 'Bonfire & Stays',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=80',
  },
]

const stats = [
  { value: '2,400m', label: 'Billing Takeoff Altitude' },
  { value: '1,200+', label: 'Happy Travelers' },
  { value: '100%', label: 'Certified Pilots & Drivers' },
  { value: '24/7', label: 'Local Bir Support' },
]

export default function HomePage() {
  return (
    <div style={{ backgroundColor: COLORS.bg, color: COLORS.cream }}>
      {/* HERO SECTION WITH LOCAL VIDEO */}
      <section className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-40"
          src="/Clips/01-hero.mp4"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 25%, rgba(112,199,171,0.18), transparent 45%), radial-gradient(circle at 82% 70%, rgba(239,30,36,0.15), transparent 45%), linear-gradient(180deg, rgba(8,13,18,0.55) 0%, rgba(8,13,18,0.85) 75%, #080D12 100%)',
          }}
        />

        <div className="relative mx-auto w-full max-w-7xl px-6">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider backdrop-blur-md"
              style={{
                backgroundColor: 'rgba(112,199,171,0.12)',
                borderColor: 'rgba(112,199,171,0.38)',
                color: COLORS.mint,
              }}
            >
              <MapPin size={13} /> Bir Billing • Himachal Pradesh
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
              className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
            >
              Ride the Hills.{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: `linear-gradient(120deg, ${COLORS.mint}, #B6F0DC)` }}
              >
                Touch the Sky.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT }}
              className="mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'rgba(249,235,209,0.8)' }}
            >
              Your complete local partner in Bir Billing for reliable hill taxis, tandem paragliding flights,
              guided Himalayan treks, and starlit mountain camping.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/plan-trip"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                style={{
                  background: `linear-gradient(120deg, ${COLORS.red}, ${COLORS.redDark})`,
                  boxShadow: '0 12px 32px rgba(239,30,36,0.38)',
                  textDecoration: 'none',
                }}
              >
                Plan Your Trip <ArrowUpRight size={16} />
              </Link>

              <Link
                to="/paragliding"
                className="inline-flex items-center gap-2 rounded-full border px-7 py-3.5 text-sm font-semibold backdrop-blur-md transition-all hover:bg-[#70C7AB]/15"
                style={{
                  borderColor: 'rgba(112,199,171,0.45)',
                  color: COLORS.mint,
                  textDecoration: 'none',
                }}
              >
                Book Paragliding <Wind size={16} />
              </Link>

              <a
                href={getWhatsAppUrl('Hi GOGO Tour & Travel! I want to inquire about a Bir Billing trip.')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition-all hover:bg-[#25D366]/15"
                style={{
                  borderColor: 'rgba(37,211,102,0.45)',
                  color: '#25D366',
                  textDecoration: 'none',
                }}
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
            </motion.div>
          </div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: EASE_OUT }}
            className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border p-6 backdrop-blur-xl sm:grid-cols-4"
            style={{
              backgroundColor: 'rgba(12,20,27,0.75)',
              borderColor: 'rgba(112,199,171,0.22)',
            }}
          >
            {stats.map((s) => (
              <div key={s.label} className="px-2">
                <div className="text-2xl font-bold sm:text-3xl" style={{ color: COLORS.mint }}>
                  {s.value}
                </div>
                <div className="mt-1 text-xs sm:text-sm" style={{ color: 'rgba(249,235,209,0.68)' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SERVICES DIRECTORY */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <FadeInUp className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
              Dedicated Experiences
            </span>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Everything Bir Billing, One Roof</h2>
          </div>
          <p className="max-w-md text-sm" style={{ color: 'rgba(249,235,209,0.68)' }}>
            Explore each service on its own dedicated page with transparent pricing, routes, and instant booking.
          </p>
        </FadeInUp>

        <StaggerContainer className="grid gap-6 md:grid-cols-2">
          {services.map((srv) => {
            const Icon = srv.icon
            return (
              <StaggerCard
                key={srv.to}
                className="group relative overflow-hidden rounded-3xl border transition-colors hover:border-[#70C7AB]/60"
                style={{
                  backgroundColor: COLORS.surface,
                  borderColor: 'rgba(249,235,209,0.1)',
                }}
              >
                <Link to={srv.to} className="block" style={{ textDecoration: 'none' }}>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={srv.image}
                      alt={srv.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: 'linear-gradient(180deg, transparent 20%, rgba(12,20,27,0.95) 100%)' }}
                    />
                    <span
                      className="absolute left-5 top-5 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-md"
                      style={{
                        backgroundColor: 'rgba(8,13,18,0.75)',
                        borderColor: 'rgba(112,199,171,0.4)',
                        color: COLORS.mint,
                      }}
                    >
                      {srv.tag}
                    </span>
                  </div>

                  <div className="p-6 pt-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-11 w-11 items-center justify-center rounded-2xl"
                          style={{ backgroundColor: 'rgba(112,199,171,0.14)', color: COLORS.mint }}
                        >
                          <Icon size={20} />
                        </div>
                        <h3 className="text-xl font-bold" style={{ color: COLORS.cream }}>
                          {srv.title}
                        </h3>
                      </div>
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-full border transition-colors group-hover:bg-[#70C7AB] group-hover:text-[#080D12]"
                        style={{ borderColor: 'rgba(112,199,171,0.35)', color: COLORS.mint }}
                      >
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: 'rgba(249,235,209,0.7)' }}>
                      {srv.desc}
                    </p>
                  </div>
                </Link>
              </StaggerCard>
            )
          })}
        </StaggerContainer>
      </section>

      {/* TAXI FLEET HIGHLIGHT */}
      <section className="border-y py-20" style={{ borderColor: 'rgba(249,235,209,0.08)', backgroundColor: 'rgba(12,20,27,0.45)' }}>
        <div className="mx-auto max-w-7xl px-6">
          <FadeInUp className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
                Tour, Travel &amp; Taxi Fleet
              </span>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Hill-Ready Vehicles &amp; Local Drivers</h2>
            </div>
            <Link
              to="/taxi"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-80"
              style={{ color: COLORS.mint, textDecoration: 'none' }}
            >
              View All Routes &amp; Fares <ArrowUpRight size={16} />
            </Link>
          </FadeInUp>

          <StaggerContainer className="grid gap-6 md:grid-cols-3">
            {TAXI_FLEET.map((car) => (
              <StaggerCard
                key={car.id}
                className="flex flex-col justify-between rounded-3xl border p-6 transition-colors hover:border-[#70C7AB]/45"
                style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(249,235,209,0.1)' }}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-semibold"
                      style={{ backgroundColor: 'rgba(112,199,171,0.14)', color: COLORS.mint }}
                    >
                      {car.tag}
                    </span>
                    <span className="flex items-center gap-1 text-xs" style={{ color: 'rgba(249,235,209,0.65)' }}>
                      <Users size={13} style={{ color: COLORS.mint }} /> {car.seats}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold">{car.name}</h3>
                  <p className="mt-1 text-xs" style={{ color: 'rgba(249,235,209,0.6)' }}>
                    {car.idealFor}
                  </p>
                  <div className="mt-4 text-2xl font-bold" style={{ color: COLORS.mint }}>
                    {car.ratePerDay}
                  </div>
                  <ul className="mt-4 space-y-2 border-t pt-4 text-xs" style={{ borderColor: 'rgba(249,235,209,0.08)' }}>
                    {car.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-center gap-2" style={{ color: 'rgba(249,235,209,0.78)' }}>
                        <CheckCircle2 size={14} style={{ color: COLORS.mint }} /> {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/taxi"
                  className="mt-6 flex items-center justify-center gap-2 rounded-2xl border py-3 text-xs font-semibold transition-all hover:bg-[#70C7AB]/15"
                  style={{ borderColor: 'rgba(112,199,171,0.35)', color: COLORS.mint, textDecoration: 'none' }}
                >
                  Book {car.name} <ArrowUpRight size={14} />
                </Link>
              </StaggerCard>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* WHY GOGO + VIDEO PREVIEW */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <FadeInUp>
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
                Why Travel With GOGO
              </span>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                Born in Bir Billing. Built for Smooth Adventures.
              </h2>
              <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: 'rgba(249,235,209,0.72)' }}>
                No middlemen, no hidden mountain surcharges. From airport pickup to your tandem takeoff and riverside
                bonfire, our local team handles every detail.
              </p>
            </FadeInUp>

            <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: ShieldCheck, title: 'Verified Safety', desc: 'Licensed pilots, inspected gliders & mountain-trained drivers.' },
                { icon: Clock, title: 'On-Time Pickups', desc: 'Punctual transfers from Kangra, Pathankot & Bir Chowgan.' },
                { icon: Compass, title: 'Custom Itineraries', desc: 'Mix & match flights, treks, camps and cabs on Plan Trip.' },
                { icon: Star, title: 'Transparent Rates', desc: 'Clear upfront pricing with zero last-minute surprises.' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <StaggerCard
                    key={item.title}
                    className="rounded-2xl border p-4"
                    style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(249,235,209,0.08)' }}
                  >
                    <Icon size={20} style={{ color: COLORS.mint }} />
                    <h4 className="mt-2.5 text-sm font-semibold">{item.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: 'rgba(249,235,209,0.62)' }}>
                      {item.desc}
                    </p>
                  </StaggerCard>
                )
              })}
            </StaggerContainer>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <FadeInUp delay={0.1} className="overflow-hidden rounded-3xl border" style={{ borderColor: 'rgba(112,199,171,0.25)' }}>
              <video autoPlay loop muted playsInline className="h-64 w-full object-cover sm:h-80" src="/Clips/03-driver.mp4" />
            </FadeInUp>
            <FadeInUp delay={0.2} className="mt-8 overflow-hidden rounded-3xl border" style={{ borderColor: 'rgba(112,199,171,0.25)' }}>
              <video autoPlay loop muted playsInline className="h-64 w-full object-cover sm:h-80" src="/Clips/04-driver.mp4" />
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <FadeInUp>
          <div
            className="relative overflow-hidden rounded-3xl border p-8 sm:p-12"
            style={{
              background: 'linear-gradient(120deg, rgba(112,199,171,0.16), rgba(12,20,27,0.96) 50%, rgba(239,30,36,0.16))',
              borderColor: 'rgba(112,199,171,0.3)',
            }}
          >
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold sm:text-4xl">Ready for Your Bir Billing Escape?</h2>
                <p className="mt-2 text-sm sm:text-base" style={{ color: 'rgba(249,235,209,0.75)' }}>
                  Build your custom itinerary in 60 seconds or talk directly with our local trip desk.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/plan-trip"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                  style={{ background: `linear-gradient(120deg, ${COLORS.red}, ${COLORS.redDark})`, textDecoration: 'none' }}
                >
                  Plan My Trip <ArrowUpRight size={16} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition-all hover:bg-white/10"
                  style={{ borderColor: 'rgba(249,235,209,0.3)', color: COLORS.cream, textDecoration: 'none' }}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </FadeInUp>
      </section>
    </div>
  )
}
