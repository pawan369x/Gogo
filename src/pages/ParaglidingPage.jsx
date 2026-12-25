import { Wind, Clock, ShieldCheck, Video, CheckCircle2, MessageCircle, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { FadeInUp, StaggerCard, StaggerContainer } from '../components/MotionPrimitives'
import { COLORS, PARAGLIDING_PACKAGES, getWhatsAppUrl } from '../data/gogoData'

export default function ParaglidingPage() {
  return (
    <div style={{ backgroundColor: COLORS.bg, color: COLORS.cream }}>
      <PageHero
        badge="World-Famous Billing Takeoff (2,400m)"
        title="Tandem Paragliding in"
        highlight="Bir Billing"
        subtitle="Soar over pine ridges and Tibetan monasteries with government-certified tandem pilots, full safety gear, and optional GoPro 4K video."
        image="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80"
        crumb="Paragliding"
        ctaLabel="Book Your Flight Slot"
        ctaTo="/contact"
      />

      {/* Flight Packages */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <StaggerContainer className="grid gap-8 lg:grid-cols-3">
          {PARAGLIDING_PACKAGES.map((pkg) => (
            <StaggerCard
              key={pkg.id}
              className="group flex flex-col overflow-hidden rounded-3xl border transition-colors hover:border-[#70C7AB]/50"
              style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(249,235,209,0.1)' }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C141B] via-transparent to-transparent" />
                <span
                  className="absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold"
                  style={{
                    backgroundColor: pkg.badge === 'Most Popular' ? COLORS.red : 'rgba(8,13,18,0.85)',
                    color: '#fff',
                    border: pkg.badge === 'Most Popular' ? 'none' : '1px solid rgba(112,199,171,0.4)',
                  }}
                >
                  {pkg.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-2xl font-bold">{pkg.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs" style={{ color: 'rgba(249,235,209,0.7)' }}>
                    <span className="flex items-center gap-1">
                      <Clock size={13} style={{ color: COLORS.mint }} /> {pkg.flightTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Wind size={13} style={{ color: COLORS.mint }} /> {pkg.altitude}
                    </span>
                  </div>

                  <div className="mt-4 text-2xl font-bold" style={{ color: COLORS.mint }}>
                    {pkg.price}
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t pt-4 text-sm" style={{ borderColor: 'rgba(249,235,209,0.08)' }}>
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-center gap-2.5" style={{ color: 'rgba(249,235,209,0.82)' }}>
                        <CheckCircle2 size={15} style={{ color: COLORS.mint }} /> {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex gap-2.5">
                  <a
                    href={getWhatsAppUrl(`Hi GOGO! I want to book ${pkg.title} (${pkg.price}) in Bir Billing.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-2xl py-3 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                    style={{ background: `linear-gradient(120deg, ${COLORS.red}, ${COLORS.redDark})`, textDecoration: 'none' }}
                  >
                    <MessageCircle size={15} /> Book Flight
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

      {/* Flight Day Info */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <FadeInUp>
          <div className="grid gap-6 rounded-3xl border p-8 md:grid-cols-3" style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(112,199,171,0.2)' }}>
            <div className="flex gap-4">
              <ShieldCheck size={28} className="shrink-0" style={{ color: COLORS.mint }} />
              <div>
                <h4 className="font-semibold">Certified Safety First</h4>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'rgba(249,235,209,0.68)' }}>
                  HP Tourism approved tandem pilots with reserve parachutes, helmets, and pre-flight wind checks.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Compass size={28} className="shrink-0" style={{ color: COLORS.mint }} />
              <div>
                <h4 className="font-semibold">Takeoff &amp; Landing Included</h4>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'rgba(249,235,209,0.68)' }}>
                  Our taxi picks you up from Bir Chowgan and drives 35 mins up to Billing Takeoff (2,400m).
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Video size={28} className="shrink-0" style={{ color: COLORS.mint }} />
              <div>
                <h4 className="font-semibold">GoPro 4K Memories</h4>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'rgba(249,235,209,0.68)' }}>
                  Raw 4K footage transferred directly to your phone right after you touch down at the landing site.
                </p>
              </div>
            </div>
          </div>
        </FadeInUp>
      </section>
    </div>
  )
}
