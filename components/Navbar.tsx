import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Car, Mountain, Tent, Wind, Menu, X, ArrowUpRight,
  MessageCircle, ChevronDown, MapPin, Users, Sparkles,
} from 'lucide-react'

const fleetCars = [
  { name: 'Swift Dzire', seats: '4 Seater', tag: 'Comfort Sedan' },
  { name: 'Maruti Alto', seats: '4 Seater', tag: 'Budget Hills' },
  { name: 'Maruti Eeco', seats: '7 Seater', tag: 'Family & Group' },
]

const adventures = [
  { label: 'Trekking', desc: 'Guided mountain trails', to: '/trekking', icon: Mountain },
  { label: 'Camping', desc: 'Bonfire & night stays', to: '/camping', icon: Tent },
  { label: 'Paragliding', desc: 'Tandem sky adventure', to: '/paragliding', icon: Wind },
]

const links = [
  { label: 'Home', to: '/', id: 'home' },
  { label: 'Gallery', to: '/gallery', id: 'gallery' },
  { label: 'FAQ', to: '/faq', id: 'faq' },
  { label: 'Contact', to: '/contact', id: 'contact' },
]

const MINT = '#70C7AB'
const RED = '#EF1E24'
const CREAM = '#F9EBD1'

export default function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const lastY = useRef(0)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const pathname = location.pathname
  const servicePaths = ['/taxi', '/trekking', '/camping', '/paragliding']
  const serviceActive = servicePaths.includes(pathname)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(y > 420 && y > lastY.current && !menuOpen)
      lastY.current = y
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, y / max) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [menuOpen])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdownOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const closeAll = () => { setMenuOpen(false); setDropdownOpen(false) }

  const linkStyle = (isActive: boolean): React.CSSProperties => ({
    backgroundColor: isActive ? 'rgba(112,199,171,0.16)' : 'transparent',
    color: isActive ? MINT : CREAM,
    textDecoration: 'none',
  })

  return (
    <>
      <style>{`
        @keyframes gogo-shine { 0%{transform:translateX(-120%) skewX(-20deg)} 100%{transform:translateX(240%) skewX(-20deg)} }
        @keyframes gogo-drop { from{opacity:0; transform:translate(-50%,10px) scale(.98)} to{opacity:1; transform:translate(-50%,0) scale(1)} }
        .gogo-book:hover .gogo-shine{ animation:gogo-shine .8s ease; }
        .gogo-dropdown{ animation:gogo-drop .25s ease both; }
      `}</style>

      <header
        className="fixed inset-x-0 top-0 z-50 transition-transform duration-500"
        style={{
          fontFamily: "'Poppins', sans-serif",
          transform: hidden ? 'translateY(-110%)' : 'translateY(0)',
        }}
      >
        {/* Top strip */}
        <div
          className="overflow-hidden transition-all duration-300"
          style={{ maxHeight: scrolled ? 0 : 36, opacity: scrolled ? 0 : 1 }}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[11px] tracking-wide" style={{ color: 'rgba(249,235,209,0.75)' }}>
            <span className="flex items-center gap-1.5">
              <MapPin size={12} style={{ color: MINT }} /> Bir Billing, Himachal Pradesh
            </span>
            <span className="hidden items-center gap-1.5 sm:flex">
              <Sparkles size={12} style={{ color: MINT }} /> Taxi • Trekking • Camping • Paragliding
            </span>
          </div>
        </div>

        <div className={`transition-all duration-300 ${scrolled ? 'px-3 sm:px-6' : 'px-4 sm:px-8'}`}>
          {/* Gradient border wrapper */}
          <div
            className="mx-auto max-w-7xl rounded-[22px] p-[1px] shadow-2xl"
            style={{ background: 'linear-gradient(120deg, rgba(112,199,171,0.55), rgba(255,255,255,0.08) 40%, rgba(239,30,36,0.45))' }}
          >
            <nav
              aria-label="Main navigation"
              className="relative flex items-center justify-between gap-4 rounded-[21px] px-4 py-2 backdrop-blur-xl sm:px-5"
              style={{ backgroundColor: scrolled ? 'rgba(8,13,18,0.94)' : 'rgba(8,13,18,0.78)' }}
            >
              {/* Logo */}
              <Link to="/" aria-label="Gogo Tour and Travel home" className="flex shrink-0 items-center">
                <img
                  src="GoGo-transparent.png"
                  alt="GOGO Tour and Travel"
                  className={`w-auto object-contain transition-all duration-300 ${scrolled ? 'h-11 sm:h-12' : 'h-14 sm:h-16'}`}
                  style={{ filter: 'drop-shadow(0 4px 14px rgba(112,199,171,0.35))' }}
                />
              </Link>

              {/* Desktop links */}
              <div className="hidden items-center gap-1 lg:flex">
                <Link
                  to="/"
                  style={linkStyle(pathname === '/')}
                  className="rounded-full px-4 py-2 text-[13px] font-medium transition-all hover:opacity-85"
                >
                  Home
                </Link>

                <div
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((p) => !p)}
                    style={linkStyle(serviceActive || dropdownOpen)}
                    className="flex items-center gap-1 rounded-full px-4 py-2 text-[13px] font-medium transition-all cursor-pointer"
                  >
                    Services
                    <ChevronDown size={15} className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {dropdownOpen && (
                    <div className="gogo-dropdown absolute left-1/2 top-full w-[600px] pt-3">
                      <div
                        className="grid grid-cols-12 gap-4 rounded-3xl border p-5 shadow-2xl"
                        style={{ backgroundColor: '#0C141B', borderColor: 'rgba(112,199,171,0.28)' }}
                      >
                        <div className="col-span-7 border-r pr-4" style={{ borderColor: 'rgba(249,235,209,0.1)' }}>
                          <div className="mb-3 flex items-center justify-between">
                            <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: MINT }}>
                              Tour, Travel &amp; Taxi
                            </span>
                            <span
                              className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                              style={{ backgroundColor: 'rgba(239,30,36,0.16)', color: '#FF6B6F' }}
                            >
                              Main Service
                            </span>
                          </div>
                          <div className="flex flex-col gap-2">
                            {fleetCars.map((car) => (
                              <Link
                                key={car.name}
                                to="/taxi"
                                onClick={() => setDropdownOpen(false)}
                                className="group flex items-center justify-between rounded-2xl border px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#70C7AB]/50 hover:bg-white/[0.06]"
                                style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderColor: 'rgba(249,235,209,0.08)', textDecoration: 'none' }}
                              >
                                <div className="flex items-center gap-3">
                                  <div
                                    className="flex h-9 w-9 items-center justify-center rounded-xl"
                                    style={{ backgroundColor: 'rgba(112,199,171,0.14)', color: MINT }}
                                  >
                                    <Car size={17} />
                                  </div>
                                  <div>
                                    <div className="text-[13px] font-semibold" style={{ color: CREAM }}>{car.name}</div>
                                    <div className="text-[11px]" style={{ color: 'rgba(249,235,209,0.6)' }}>{car.tag}</div>
                                  </div>
                                </div>
                                <span className="flex items-center gap-1 text-[11px] font-medium" style={{ color: MINT }}>
                                  <Users size={12} /> {car.seats}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div className="col-span-5 flex flex-col">
                          <span className="mb-3 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'rgba(249,235,209,0.55)' }}>
                            Experiences
                          </span>
                          <div className="flex flex-1 flex-col gap-1.5">
                            {adventures.map((s) => {
                              const Icon = s.icon
                              const isCurrent = pathname === s.to
                              return (
                                <Link
                                  key={s.label}
                                  to={s.to}
                                  onClick={() => setDropdownOpen(false)}
                                  className="flex items-center gap-3 rounded-2xl px-3 py-3 transition-all hover:bg-white/[0.05]"
                                  style={{
                                    textDecoration: 'none',
                                    backgroundColor: isCurrent ? 'rgba(112,199,171,0.12)' : 'transparent',
                                  }}
                                >
                                  <Icon size={18} style={{ color: MINT }} />
                                  <div>
                                    <div className="text-[13px] font-medium" style={{ color: isCurrent ? MINT : CREAM }}>{s.label}</div>
                                    <div className="text-[11px]" style={{ color: 'rgba(249,235,209,0.55)' }}>{s.desc}</div>
                                  </div>
                                </Link>
                              )
                            })}
                          </div>
                          <Link
                            to="/plan-trip"
                            onClick={() => setDropdownOpen(false)}
                            className="mt-2 flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-[12px] font-semibold transition-all hover:bg-[#70C7AB]/15"
                            style={{ borderColor: 'rgba(112,199,171,0.4)', color: MINT, textDecoration: 'none' }}
                          >
                            Plan Your Trip <ArrowUpRight size={14} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {links.slice(1).map((l) => (
                  <Link
                    key={l.id}
                    to={l.to}
                    style={linkStyle(pathname === l.to)}
                    className="rounded-full px-4 py-2 text-[13px] font-medium transition-all hover:opacity-85"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>

              {/* Right actions */}
              <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
                <Link
                  to="/plan-trip"
                  className="rounded-full border px-4 py-2 text-[13px] font-semibold transition-all hover:bg-[#70C7AB]/20"
                  style={{
                    backgroundColor: pathname === '/plan-trip' ? 'rgba(112,199,171,0.25)' : 'rgba(112,199,171,0.12)',
                    borderColor: 'rgba(112,199,171,0.45)',
                    color: MINT,
                    textDecoration: 'none',
                  }}
                >
                  Plan Trip
                </Link>
                <a
                  href="https://wa.me/918278886495"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-full border transition-transform hover:scale-110"
                  style={{ backgroundColor: 'rgba(37,211,102,0.14)', borderColor: 'rgba(37,211,102,0.4)', color: '#25D366' }}
                >
                  <MessageCircle size={18} />
                </a>
                <Link
                  to="/contact"
                  className="gogo-book relative flex items-center gap-1.5 overflow-hidden rounded-full px-5 py-2.5 text-[13px] font-semibold transition-transform hover:-translate-y-0.5"
                  style={{ background: `linear-gradient(120deg, ${RED}, #C40F16)`, color: '#fff', textDecoration: 'none', boxShadow: '0 8px 24px rgba(239,30,36,0.35)' }}
                >
                  <span className="gogo-shine absolute inset-y-0 w-1/3 bg-white/30" />
                  <span className="relative">Book Now</span>
                  <ArrowUpRight size={15} className="relative" />
                </Link>
              </div>

              {/* Mobile hamburger */}
              <button
                type="button"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-2xl border lg:hidden"
                style={{ backgroundColor: 'rgba(112,199,171,0.12)', borderColor: 'rgba(112,199,171,0.35)', color: CREAM }}
              >
                <Menu size={21} />
              </button>

              {/* Scroll progress line */}
              <div className="absolute inset-x-5 -bottom-[1px] h-[2px] overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full transition-[width] duration-150"
                  style={{ width: `${progress * 100}%`, background: `linear-gradient(90deg, ${MINT}, ${RED})` }}
                />
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile backdrop + drawer */}
      <div
        onClick={closeAll}
        className={`fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
      />
      <aside
        aria-hidden={!menuOpen}
        className={`fixed right-0 top-0 z-50 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto border-l p-6 shadow-2xl transition-transform duration-300 lg:hidden ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ fontFamily: "'Poppins', sans-serif", backgroundColor: '#080D12', borderColor: 'rgba(112,199,171,0.2)' }}
      >
        <div className="mb-6 flex items-center justify-between border-b pb-4" style={{ borderColor: 'rgba(249,235,209,0.12)' }}>
          <img src="GoGo-transparent.png" alt="GOGO Tour and Travel" className="h-12 w-auto object-contain" />
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeAll}
            className="flex h-10 w-10 items-center justify-center rounded-2xl border"
            style={{ backgroundColor: 'rgba(239,30,36,0.15)', borderColor: 'rgba(239,30,36,0.4)', color: CREAM }}
          >
            <X size={19} />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1" aria-label="Mobile navigation">
          {[
            { label: 'Home', to: '/' },
            { label: 'Gallery', to: '/gallery' },
            { label: 'Plan Trip', to: '/plan-trip' },
            { label: 'FAQ', to: '/faq' },
            { label: 'Contact', to: '/contact' },
          ].map((l) => (
            <Link
              key={l.label}
              to={l.to}
              onClick={closeAll}
              className="rounded-2xl px-4 py-3 text-lg font-semibold transition-all hover:bg-white/5"
              style={{
                color: pathname === l.to ? MINT : CREAM,
                backgroundColor: pathname === l.to ? 'rgba(112,199,171,0.12)' : 'transparent',
                textDecoration: 'none',
              }}
            >
              {l.label}
            </Link>
          ))}

          <div className="mt-4 text-[11px] font-semibold uppercase tracking-wider" style={{ color: MINT }}>Taxi Fleet</div>
          {fleetCars.map((car) => (
            <Link
              key={car.name}
              to="/taxi"
              onClick={closeAll}
              className="flex items-center justify-between rounded-2xl border px-4 py-3"
              style={{ backgroundColor: 'rgba(112,199,171,0.07)', borderColor: 'rgba(112,199,171,0.18)', textDecoration: 'none' }}
            >
              <span className="flex items-center gap-2.5 text-sm font-semibold" style={{ color: CREAM }}>
                <Car size={16} style={{ color: MINT }} /> {car.name}
              </span>
              <span className="text-[11px]" style={{ color: MINT }}>{car.seats}</span>
            </Link>
          ))}

          <div className="mt-4 text-[11px] font-semibold uppercase tracking-wider" style={{ color: MINT }}>Experiences</div>
          {adventures.map((s) => {
            const Icon = s.icon
            return (
              <Link
                key={s.label}
                to={s.to}
                onClick={closeAll}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium hover:bg-white/5"
                style={{ color: pathname === s.to ? MINT : CREAM, textDecoration: 'none' }}
              >
                <Icon size={17} style={{ color: MINT }} /> {s.label}
                <span className="text-[11px]" style={{ color: 'rgba(249,235,209,0.5)' }}>{s.desc}</span>
              </Link>
            )
          })}
        </nav>

        <div className="mt-6 flex flex-col gap-2.5 border-t pt-4" style={{ borderColor: 'rgba(249,235,209,0.12)' }}>
          <Link
            to="/contact"
            onClick={closeAll}
            className="flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold"
            style={{ background: `linear-gradient(120deg, ${RED}, #C40F16)`, color: '#fff', textDecoration: 'none' }}
          >
            Book Now <ArrowUpRight size={16} />
          </Link>
          <a
            href="https://wa.me/918278886495"
            target="_blank"
            rel="noreferrer"
            onClick={closeAll}
            className="flex items-center justify-center gap-2 rounded-2xl border px-5 py-3.5 text-sm font-semibold"
            style={{ backgroundColor: 'rgba(37,211,102,0.14)', borderColor: 'rgba(37,211,102,0.4)', color: '#25D366', textDecoration: 'none' }}
          >
            <MessageCircle size={16} /> Chat on WhatsApp
          </a>
        </div>
      </aside>
    </>
  )
}
