import { useState } from 'react'
import { ArrowRightLeft, CalendarDays, CarFront, Clock3, MapPin, MessageCircle, Phone, Users } from 'lucide-react'
import { COLORS, getWhatsAppUrl } from '../data/gogoData'

const tripTypes = ['One Way', 'Round Trip']

export default function RideBookingCard() {
  const [tripType, setTripType] = useState('One Way')
  const [pickup, setPickup] = useState('Bir Billing')
  const [drop, setDrop] = useState('Kangra Airport')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('09:00')
  const [passengers, setPassengers] = useState('2')
  const [vehicle, setVehicle] = useState('Swift Dzire')

  function swapLocations() {
    setPickup(drop)
    setDrop(pickup)
  }

  function submitBooking(event) {
    event.preventDefault()
    const message = [
      'Hi GOGO! I want to book a ride.',
      '',
      `Trip: ${tripType}`,
      `Pickup: ${pickup}`,
      `Destination: ${drop}`,
      `Date: ${date}`,
      `Time: ${time}`,
      `Passengers: ${passengers}`,
      `Vehicle: ${vehicle}`,
    ].join('\n')
    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
  }

  const fieldClass =
    'h-12 w-full rounded-xl border px-11 text-sm outline-none transition focus:border-[#70C7AB] focus:ring-2 focus:ring-[#70C7AB]/15'
  const fieldStyle = {
    backgroundColor: 'rgba(8,13,18,0.78)',
    borderColor: 'rgba(249,235,209,0.12)',
    color: COLORS.cream,
    colorScheme: 'dark',
  }

  return (
    <section className="relative z-20 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div
        className="overflow-hidden rounded-[28px] border shadow-[0_24px_80px_rgba(0,0,0,0.38)]"
        style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(112,199,171,0.22)' }}
      >
        <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
          <div className="relative min-h-[280px] overflow-hidden sm:min-h-[340px] lg:min-h-[520px]">
            <img
              src={`${import.meta.env.BASE_URL}gogo-owner-car.jpeg`}
              alt="GOGO local taxi with driver in the mountains"
              className="absolute inset-0 h-full w-full object-cover object-[50%_58%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080D12] via-[#080D12]/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <div
                className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] backdrop-blur-md"
                style={{ borderColor: 'rgba(249,235,209,0.22)', backgroundColor: 'rgba(8,13,18,0.72)', color: COLORS.cream }}
              >
                <span className="h-2 w-2 rounded-full bg-[#70C7AB] shadow-[0_0_12px_#70C7AB]" />
                Available 24/7
              </div>
              <h2 className="max-w-md text-3xl font-bold leading-tight sm:text-4xl" style={{ color: COLORS.cream }}>
                Book a Ride<br />
                <span style={{ color: COLORS.mint }}>with GOGO</span>
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed" style={{ color: 'rgba(249,235,209,0.72)' }}>
                Local hill drivers, transparent fares and doorstep pickup across Bir Billing.
              </p>
            </div>
          </div>

          <form onSubmit={submitBooking} className="p-5 sm:p-8 lg:p-10">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: COLORS.mint }}>
                  Instant Booking
                </span>
                <h3 className="mt-1 text-xl font-bold sm:text-2xl" style={{ color: COLORS.cream }}>
                  Plan your journey
                </h3>
              </div>
              <a
                href="tel:+918278886495"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors hover:bg-[#70C7AB]/15"
                style={{ borderColor: 'rgba(112,199,171,0.4)', color: COLORS.mint }}
                aria-label="Call GOGO"
              >
                <Phone size={18} />
              </a>
            </div>

            <div className="mb-5 grid grid-cols-2 gap-2 rounded-2xl border p-1.5" style={{ borderColor: 'rgba(249,235,209,0.08)', backgroundColor: 'rgba(255,255,255,0.025)' }}>
              {tripTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTripType(type)}
                  className="h-10 rounded-xl text-xs font-bold transition-all"
                  style={{
                    backgroundColor: tripType === type ? COLORS.mint : 'transparent',
                    color: tripType === type ? COLORS.bg : 'rgba(249,235,209,0.58)',
                  }}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="grid gap-3">
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2" size={17} style={{ color: COLORS.mint }} />
                <input
                  required
                  value={pickup}
                  onChange={(event) => setPickup(event.target.value)}
                  placeholder="Pickup location"
                  className={fieldClass}
                  style={fieldStyle}
                />
                <button
                  type="button"
                  onClick={swapLocations}
                  className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border bg-[#080D12] transition-transform hover:rotate-180"
                  style={{ borderColor: 'rgba(112,199,171,0.28)', color: COLORS.mint }}
                  aria-label="Swap locations"
                >
                  <ArrowRightLeft size={14} />
                </button>
              </div>

              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2" size={17} style={{ color: COLORS.red }} />
                <input
                  required
                  value={drop}
                  onChange={(event) => setDrop(event.target.value)}
                  placeholder="Drop location"
                  className={fieldClass}
                  style={fieldStyle}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="relative">
                  <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2" size={17} style={{ color: COLORS.mint }} />
                  <input
                    required
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className={fieldClass}
                    style={fieldStyle}
                  />
                </div>
                <div className="relative">
                  <Clock3 className="absolute left-4 top-1/2 -translate-y-1/2" size={17} style={{ color: COLORS.mint }} />
                  <input
                    required
                    type="time"
                    value={time}
                    onChange={(event) => setTime(event.target.value)}
                    className={fieldClass}
                    style={fieldStyle}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2" size={17} style={{ color: COLORS.mint }} />
                  <select
                    value={passengers}
                    onChange={(event) => setPassengers(event.target.value)}
                    className={fieldClass}
                    style={fieldStyle}
                  >
                    {[1, 2, 3, 4, 5, 6, 7].map((count) => (
                      <option key={count} value={count}>{count} {count === 1 ? 'Passenger' : 'Passengers'}</option>
                    ))}
                  </select>
                </div>
                <div className="relative">
                  <CarFront className="absolute left-4 top-1/2 -translate-y-1/2" size={17} style={{ color: COLORS.mint }} />
                  <select
                    value={vehicle}
                    onChange={(event) => setVehicle(event.target.value)}
                    className={fieldClass}
                    style={fieldStyle}
                  >
                    <option>Swift Dzire</option>
                    <option>Maruti Alto</option>
                    <option>Maruti Eeco</option>
                    <option>Need Recommendation</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-2xl text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(239,30,36,0.28)]"
              style={{ background: `linear-gradient(120deg, ${COLORS.red}, ${COLORS.redDark})` }}
            >
              <MessageCircle size={18} />
              Check Fare &amp; Confirm on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
