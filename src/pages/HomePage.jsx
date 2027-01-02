import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight, Car, Mountain, Tent, Wind, ShieldCheck,
  Star, Clock, Users, CheckCircle2, Compass, MapPin,
} from 'lucide-react'
import { COLORS, TAXI_FLEET } from '../data/gogoData'
import { applySeoMeta } from '../utils/seo'
import { FadeInUp, StaggerCard, StaggerContainer } from '../components/MotionPrimitives'
import ScrollHero from '../components/ScrollHero'
import BookRide from '../components/BookRide'
import ScrollServicesShowcase from '../components/ScrollServicesShowcase'
import TestimonialScroll from '../components/TestimonialScroll'

const services = [
  {
    title: 'Tour, Travel & Taxi',
    desc: 'Reliable hill-ready cabs — Swift Dzire, Maruti Alto & 7-Seater Eeco for Bir Billing, Dharamshala, Airport & outstation.',
    to: '/taxi',
    icon: Car,
    tag: 'Main Service',
    image: '/images/taxi-fleet-real.jpg',
    imagePos: 'object-[center_64%]',
    highlights: ['24/7 Kangra Airport & Pathankot Pickups', 'Verified Local Mountain Drivers', 'Direct Chat & Call Fare Quotes'],
  },
  {
    title: 'Tandem Paragliding',
    desc: 'Fly from Asia’s #1 paragliding site at 2,400m Billing Takeoff with certified pilots & GoPro 4K flight footage.',
    to: '/paragliding',
    icon: Wind,
    tag: '2,400m Takeoff',
    image: '/images/paragliding-real.jpg',
    imagePos: 'object-[78%_center]',
    highlights: ['Government-Certified Tandem Pilots', '15–45 Min Thermal & Acro Flights', 'Takeoff Transfer from Bir Included'],
  },
  {
    title: 'Guided Trekking',
    desc: 'Explore Rajgundha Valley, Hanumangarh Peak, and hidden waterfall trails with experienced local mountain guides.',
    to: '/trekking',
    icon: Mountain,
    tag: '4 Curated Trails',
    image: '/images/trekking-real.jpg',
    imagePos: 'object-[center_48%]',
    highlights: ['Rajgundha, Hanumangarh & Barot Trails', 'Certified Local Mountain Guides', 'Meals, Tents & Permits Handled'],
  },
  {
    title: 'Mountain Camping',
    desc: 'Bonfire nights, stargazing, Himachali meals, and cozy alpine tents or luxury domes under the Dhauladhar sky.',
    to: '/camping',
    icon: Tent,
    tag: 'Bonfire & Stays',
    image: '/images/camping-real.jpg',
    imagePos: 'object-[center_36%]',
    highlights: ['Alpine Tents & Private Luxury Domes', 'Evening Bonfire & Stargazing', 'Fresh Home-Cooked Himachali Meals'],
  },
]

const stats = [
  { value: '2,400m', label: 'Billing Takeoff Altitude' },
  { value: '1,200+', label: 'Happy Travelers' },
  { value: '100%', label: 'Certified Pilots & Drivers' },
  { value: '24/7', label: 'Local Bir Support' },
]

export default function HomePage() {
  useEffect(() => {
    return applySeoMeta({
      title: 'Taxi Service, Paragliding, Trekking & Camping Bir Billing | GOGO Tour and Travel',
      description:
        'Bir Billing me 24/7 local taxi service (Swift Dzire, Maruti Alto, 7-seater Eeco), Kangra Airport pickup, tandem paragliding, guided trekking & mountain camping. Call/WhatsApp: +91 82788 86495.',
      path: '/',
      schemas: [
        {
          '@type': ['LocalBusiness', 'TaxiService'],
          name: 'Gogo Tour and Travel',
          url: 'https://gogotourtravles.com/',
          telephone: '+91 82788 86495',
          priceRange: 'On Call / WhatsApp',
          areaServed: [
            'Bir Billing',
            'Dharamshala',
            'McLeodganj',
            'Palampur',
            'Baijnath',
            'Kangra Airport',
            'Delhi',
            'Manali',
          ],
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Near Landing Site, Bir Chowgan',
            addressLocality: 'Bir',
            addressRegion: 'Himachal Pradesh',
            postalCode: '176077',
            addressCountry: 'IN',
          },
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
              opens: '00:00',
              closes: '23:59',
            },
          ],
        },
        {
          '@type': 'WebSite',
          name: 'Gogo Tour and Travel',
          url: 'https://gogotourtravles.com/',
        },
      ],
    })
  }, [])

  return (
    <div style={{ backgroundColor: COLORS.bg, color: COLORS.cream }}>
      {/* SCROLL-DRIVEN 120-FRAME HERO (MOBILE / DESKTOP) */}
      <ScrollHero />

      <BookRide />

      {/* SCROLL-DRIVEN SEQUENTIAL EXPERIENCE DECK */}
      <ScrollServicesShowcase services={services} />

      {/* STATS BAR */}
      <section className="relative z-10 mx-auto mt-10 max-w-7xl px-4 sm:px-6">
        <FadeInUp
          className="grid grid-cols-2 gap-4 rounded-3xl border p-6 backdrop-blur-xl sm:grid-cols-4"
          style={{
            backgroundColor: 'rgba(12,20,27,0.85)',
            borderColor: 'rgba(112,199,171,0.22)',
          }}
        >
          {stats.map((s) => (
            <div key={s.label} className="px-2">
              <div className="font-display text-2xl font-bold sm:text-3xl" style={{ color: COLORS.mint }}>
                {s.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm" style={{ color: 'rgba(249,235,209,0.68)' }}>
                {s.label}
              </div>
            </div>
          ))}
        </FadeInUp>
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
              View All Routes &amp; Fleet <ArrowUpRight size={16} />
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
                  <div className="mt-4 text-sm font-semibold" style={{ color: COLORS.mint }}>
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

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: COLORS.mint }}>
              Popular Routes:
            </span>
            {[
              { label: 'Bir to Dharamshala Taxi', to: '/taxi/bir-billing-to-dharamshala' },
              { label: 'Kangra Airport Taxi', to: '/taxi/kangra-airport-to-bir-billing' },
              { label: 'Delhi to Bir Billing Taxi', to: '/taxi/delhi-to-bir-billing' },
              { label: 'Bir Billing Kaise Pahunche', to: '/taxi/bir-billing-kaise-pahunche' },
              { label: 'Paragliding Bir Billing', to: '/paragliding/bir-billing-price' },
              { label: 'Low Budget Bir Trip', to: '/taxi/budget-bir-billing-trip' },
            ].map((route) => (
              <Link
                key={route.to}
                to={route.to}
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors hover:bg-[#70C7AB]/15"
                style={{ borderColor: 'rgba(112,199,171,0.28)', color: COLORS.cream, textDecoration: 'none' }}
              >
                <MapPin size={12} style={{ color: COLORS.mint }} /> {route.label}
              </Link>
            ))}
          </div>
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
                { icon: Star, title: 'Direct Chat & Call Quotes', desc: 'Honest rates shared directly on WhatsApp or call with zero surprises.' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <StaggerCard
                    key={item.title}
                    className="rounded-2xl border p-4"
                    style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(249,235,209,0.08)' }}
                  >
                    <Icon size={20} style={{ color: COLORS.mint }} />
                    <h3 className="mt-2.5 text-sm font-semibold">{item.title}</h3>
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
              <img loading="lazy" className="h-64 w-full object-cover object-center sm:h-80" src="/images/gogo-driver-bir.jpg" alt="GOGO Tour and Travel experienced local hill driver in Bir Billing" />
            </FadeInUp>
            <FadeInUp delay={0.2} className="mt-8 overflow-hidden rounded-3xl border" style={{ borderColor: 'rgba(112,199,171,0.25)' }}>
              <img loading="lazy" className="h-64 w-full object-cover object-center sm:h-80" src="/images/gogo-alto-bir.jpg" alt="GOGO Tour and Travel white Maruti Alto taxi with Dhauladhar mountains in Bir Billing" />
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <TestimonialScroll />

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
