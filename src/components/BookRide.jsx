import { useState } from 'react'
import { ArrowRightLeft, Calendar, CarFront, Clock3, MapPin, MessageCircle, Users } from 'lucide-react'
import { COLORS, getWhatsAppUrl } from '../data/gogoData'

const VEHICLES = [
  'Swift Dzire - 4 Seater',
  'Maruti Alto - 4 Seater',
  'Maruti Eeco - 7 Seater',
]

export default function BookRide() {
  const [tripType, setTripType] = useState('One Way')
  const [pickup, setPickup] = useState('Bir Chowgan')
  const [drop, setDrop] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('09:00')
  const [passengers, setPassengers] = useState(2)
  const [vehicle, setVehicle] = useState(VEHICLES[0])

  const whatsappUrl = getWhatsAppUrl(
    `Hi GOGO Tour & Travel! I want to book a ride.\n\nTrip: ${tripType}\nPickup: ${pickup}\nDrop: ${drop || 'Bir Billing'}\nDate: ${date || 'Flexible'}\nTime: ${time}\nPassengers: ${passengers}\nVehicle: ${vehicle}`
  )

  function swapLocations() {
    setPickup(drop)
    setDrop(pickup)
  }

  function submitBooking(event) {
    event.preventDefault()
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="relative z-20 mx-auto -mt-16 max-w-7xl px-4 sm:-mt-20 sm:px-6">
      <div
        className="grid overflow-hidden rounded-[28px] border shadow-[0_24px_80px_rgba(0,0,0,0.38)] lg:grid-cols-[1.05fr_0.95fr]"
        style={{
          backgroundColor: COLORS.surface,
          borderColor: 'rgba(112,199,171,0.22)',
        }}
      >
        <div className="relative min-h-[300px] overflow-hidden sm:min-h-[360px] lg:min-h-[440px]">
          <img
            src={`${import.meta.env.BASE_URL}gogo-snow-driver.jpg`}
            alt="GOGO hill driver standing beside a taxi in snow"
            className="absolute inset-0 h-full w-full object-cover object-[50%_46%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080D12]/90 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 sm:p-8">
            <div
              className="mb-3 inline-flex rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]"
              style={{ borderColor: 'rgba(112,199,171,0.5)', color: COLORS.mint, backgroundColor: 'rgba(8,13,18,0.72)' }}
            >
              24/7 Bir Billing Taxi
            </div>
            <h2 className="max-w-md text-3xl font-bold leading-tight sm:text-4xl" style={{ color: COLORS.cream }}>
              Book Ride With GOGO
            </h2>
            <p className="mt-2 max-w-sm text-sm" style={{ color: 'rgba(249,235,209,0.72)' }}>
              Local hill drivers, clean cars, and instant WhatsApp confirmation.
            </p>
          </div>
        </div>

        <form
          onSubmit={submitBooking}
          className="grid content-center gap-4 p-5 sm:p-8"
        >
          <div className="mb-1 grid grid-cols-2 gap-2 rounded-2xl border p-1.5" style={{ borderColor: 'rgba(249,235,209,0.08)', backgroundColor: 'rgba(255,255,255,0.025)' }}>
            {['One Way', 'Round Trip'].map((type) => (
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

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-xs font-semibold" style={{ color: 'rgba(249,235,209,0.72)' }}>
                <MapPin size={14} style={{ color: COLORS.mint }} /> Pickup
              </span>
              <div className="relative">
                <input
                  required
                  value={pickup}
                  onChange={(event) => setPickup(event.target.value)}
                  placeholder="Pickup location"
                  className="h-12 w-full rounded-2xl border px-4 pr-12 text-sm outline-none transition-colors focus:border-[#70C7AB]"
                  style={{ backgroundColor: '#080D12', borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
                />
                <button
                  type="button"
                  onClick={swapLocations}
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border"
                  style={{ borderColor: 'rgba(112,199,171,0.28)', color: COLORS.mint, backgroundColor: '#080D12' }}
                  aria-label="Swap pickup and destination"
                >
                  <ArrowRightLeft size={14} />
                </button>
              </div>
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-xs font-semibold" style={{ color: 'rgba(249,235,209,0.72)' }}>
                <MapPin size={14} style={{ color: COLORS.red }} /> Destination
              </span>
              <input
                required
                value={drop}
                onChange={(event) => setDrop(event.target.value)}
                placeholder="Where do you want to go?"
                className="h-12 w-full rounded-2xl border px-4 text-sm outline-none transition-colors focus:border-[#70C7AB]"
                style={{ backgroundColor: '#080D12', borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-xs font-semibold" style={{ color: 'rgba(249,235,209,0.72)' }}>
                <Calendar size={14} style={{ color: COLORS.mint }} /> Travel Date
              </span>
              <input
                type="date"
                required
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="h-12 w-full rounded-2xl border px-4 text-sm outline-none transition-colors focus:border-[#70C7AB]"
                style={{ backgroundColor: '#080D12', borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-xs font-semibold" style={{ color: 'rgba(249,235,209,0.72)' }}>
                <Clock3 size={14} style={{ color: COLORS.mint }} /> Pickup Time
              </span>
              <input
                type="time"
                required
                value={time}
                onChange={(event) => setTime(event.target.value)}
                className="h-12 w-full rounded-2xl border px-4 text-sm outline-none transition-colors focus:border-[#70C7AB]"
                style={{ backgroundColor: '#080D12', borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-xs font-semibold" style={{ color: 'rgba(249,235,209,0.72)' }}>
                <CarFront size={14} style={{ color: COLORS.mint }} /> Preferred Vehicle
              </span>
              <select
                value={vehicle}
                onChange={(event) => setVehicle(event.target.value)}
                className="h-12 w-full rounded-2xl border px-4 text-sm outline-none transition-colors focus:border-[#70C7AB]"
                style={{ backgroundColor: '#080D12', borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
              >
                {VEHICLES.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-xs font-semibold" style={{ color: 'rgba(249,235,209,0.72)' }}>
                <Users size={14} style={{ color: COLORS.mint }} /> Passengers
              </span>
              <select
                value={passengers}
                onChange={(event) => setPassengers(Number(event.target.value))}
                className="h-12 w-full rounded-2xl border px-4 text-sm outline-none transition-colors focus:border-[#70C7AB]"
                style={{ backgroundColor: '#080D12', borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
              >
                {[1, 2, 3, 4, 5, 6, 7].map((count) => (
                  <option key={count} value={count}>{count} {count === 1 ? 'Passenger' : 'Passengers'}</option>
                ))}
              </select>
            </label>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-1 inline-flex h-[52px] items-center justify-center gap-2 rounded-2xl px-5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
            style={{
              background: `linear-gradient(135deg, ${COLORS.red}, ${COLORS.redDark})`,
              boxShadow: '0 14px 34px rgba(239,30,36,0.28)',
              textDecoration: 'none',
            }}
          >
            <MessageCircle size={18} /> Check &amp; Book on WhatsApp
          </a>
        </form>
      </div>
    </section>
  )
}
