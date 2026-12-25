import { Tent, MapPin, Users, CheckCircle2, MessageCircle, Flame } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { StaggerCard, StaggerContainer } from '../components/MotionPrimitives'
import { COLORS, CAMP_PACKAGES, getWhatsAppUrl } from '../data/gogoData'

export default function CampingPage() {
  return (
    <div style={{ backgroundColor: COLORS.bg, color: COLORS.cream }}>
      <PageHero
        badge="Bonfire & Night Stays"
        title="Mountain Camping &"
        highlight="Starlight Nights"
        subtitle="Wake up above the clouds at Billing Takeoff, sleep beside the Uhl river in Rajgundha, or unwind in private luxury glamping domes."
        image="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1400&q=80"
        crumb="Camping"
        ctaLabel="Reserve Your Tent"
        ctaTo="/contact"
      />

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <StaggerContainer className="grid gap-8 lg:grid-cols-3">
          {CAMP_PACKAGES.map((camp) => (
            <StaggerCard
              key={camp.id}
              className="group flex flex-col overflow-hidden rounded-3xl border transition-colors hover:border-[#70C7AB]/50"
              style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(249,235,209,0.1)' }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={camp.image}
                  alt={camp.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C141B] via-transparent to-transparent" />
                <span
                  className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold"
                  style={{ backgroundColor: 'rgba(8,13,18,0.85)', color: COLORS.mint, border: '1px solid rgba(112,199,171,0.4)' }}
                >
                  <Flame size={12} /> Bonfire + Meals
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-2xl font-bold">{camp.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs" style={{ color: 'rgba(249,235,209,0.68)' }}>
                    <span className="flex items-center gap-1">
                      <MapPin size={13} style={{ color: COLORS.mint }} /> {camp.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={13} style={{ color: COLORS.mint }} /> {camp.capacity}
                    </span>
                  </div>

                  <div className="mt-4 text-2xl font-bold" style={{ color: COLORS.mint }}>
                    {camp.price}
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t pt-4 text-sm" style={{ borderColor: 'rgba(249,235,209,0.08)' }}>
                    {camp.includes.map((item) => (
                      <li key={item} className="flex items-center gap-2.5" style={{ color: 'rgba(249,235,209,0.82)' }}>
                        <CheckCircle2 size={15} style={{ color: COLORS.mint }} /> {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex gap-2.5">
                  <a
                    href={getWhatsAppUrl(`Hi GOGO! I want to book ${camp.title} (${camp.price}).`)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-2xl py-3 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                    style={{ background: `linear-gradient(120deg, ${COLORS.red}, ${COLORS.redDark})`, textDecoration: 'none' }}
                  >
                    <MessageCircle size={15} /> Book Camp
                  </a>
                  <Link
                    to="/plan-trip"
                    className="flex items-center justify-center rounded-2xl border px-4 py-3 text-xs font-semibold transition-colors hover:bg-[#70C7AB]/15"
                    style={{ borderColor: 'rgba(112,199,171,0.4)', color: COLORS.mint, textDecoration: 'none' }}
                  >
                    <Tent size={15} />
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
