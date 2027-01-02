export const COLORS = {
  bg: '#080D12',
  surface: '#0C141B',
  surfaceAlt: '#111C26',
  mint: '#70C7AB',
  red: '#EF1E24',
  redDark: '#C40F16',
  cream: '#F9EBD1',
}

export const WHATSAPP_NUMBER = '918278886495'
export const PHONE_DISPLAY = '+91 82788 86495'
export const PHONE_TEL = '+918278886495'
export const CONTACT_EMAIL = 'abhinabhai7890@gmail.com'

export const getWhatsAppUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const TAXI_FLEET = [
  {
    id: 'swift-dzire',
    name: 'Swift Dzire',
    seats: '4 Seater',
    tag: 'Comfort Sedan',
    ratePerDay: 'Price on Chat / Call',
    baseTransfer: 'Ask on Chat / Call',
    luggage: '3 Medium Bags',
    idealFor: 'Couples, Solo & Airport Transfers',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=80',
    features: ['AC & Heater', 'Experienced Hill Driver', 'Clean Plush Interiors', 'Music & USB Charging'],
  },
  {
    id: 'maruti-alto',
    name: 'Maruti Alto',
    seats: '4 Seater',
    tag: 'Budget Hills',
    ratePerDay: 'Price on Chat / Call',
    baseTransfer: 'Ask on Chat / Call',
    luggage: '2 Small Bags',
    idealFor: 'Narrow Mountain Roads & Budget Trips',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80',
    features: ['Agile on Steep Hairpins', 'Best Fuel Economy', 'Local Bir-Billing Routes', 'Doorstep Pickup'],
  },
  {
    id: 'maruti-eeco',
    name: 'Maruti Eeco',
    seats: '7 Seater',
    tag: 'Family & Group',
    ratePerDay: 'Price on Chat / Call',
    baseTransfer: 'Ask on Chat / Call',
    luggage: '5 Large Bags + Gear',
    idealFor: 'Families, Trekking Groups & Paragliding Pilots',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80',
    features: ['Spacious 7-Seater Cabin', 'Roof Carrier Available', 'Group Tour Ready', '24/7 Outstation Support'],
  },
]

export const TAXI_ROUTES = [
  { from: 'Bir', to: 'Baijnath', distance: '13 km', time: '25 mins', price: 'Price on Chat / Call' },
  { from: 'Bir', to: 'Billing Takeoff (2,400m)', distance: '14 km', time: '35 mins', price: 'Price on Chat / Call' },
  { from: 'Bir', to: 'Joginder Nagar', distance: '25 km', time: '45 mins', price: 'Price on Chat / Call' },
  { from: 'Bir', to: 'Palampur', distance: '32 km', time: '55 mins', price: 'Price on Chat / Call' },
  { from: 'Bir', to: 'Barot Valley', distance: '52 km', time: '1 hr 45 mins', price: 'Price on Chat / Call' },
  { from: 'Bir', to: 'Dharamshala / McLeodganj', distance: '65 km', time: '2 hrs', price: 'Price on Chat / Call' },
  { from: 'Bir', to: 'Kangra Airport (Gaggal)', distance: '68 km', time: '1 hr 50 mins', price: 'Price on Chat / Call' },
  { from: 'Bir', to: 'Pathankot Railway Station', distance: '145 km', time: '3 hrs 45 mins', price: 'Price on Chat / Call' },
  { from: 'Bir', to: 'Chandigarh (One-Way)', distance: '290 km', time: '7 hrs 30 mins', price: 'Price on Chat / Call' },
]

export const TREK_PACKAGES = [
  {
    id: 'rajgundha',
    title: 'Rajgundha Valley Trek',
    duration: '2 Days / 1 Night',
    difficulty: 'Easy – Moderate',
    altitude: '2,650 m',
    price: 'Price on Chat / Call',
    image: '/images/trekking-real.jpg',
    highlights: ['Billing to Rajgundha pine trail', 'Riverside bonfire & dinner', 'Dhauladhar panoramic sunrise', 'Certified local mountain guide'],
  },
  {
    id: 'hanumangarh',
    title: 'Hanumangarh Peak Summit',
    duration: '1 Day (6–7 hrs)',
    difficulty: 'Moderate – Challenging',
    altitude: '3,200 m',
    price: 'Price on Chat / Call',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
    highlights: ['360° snow-clad Dhauladhar views', 'Ancient hilltop temple', 'Rhododendron & oak forests', 'Packed trail lunch included'],
  },
  {
    id: 'waterfall-walk',
    title: 'Gunehar Waterfall & Monastery Trail',
    duration: 'Half Day (4 hrs)',
    difficulty: 'Easy (All Ages)',
    altitude: '1,600 m',
    price: 'Price on Chat / Call',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80',
    highlights: ['Hidden waterfall dip', 'Chokling & Sherabling monasteries', 'Village tea-house stop', 'Ideal morning warm-up walk'],
  },
  {
    id: 'barot-ridge',
    title: 'Billing to Barot Ridge Expedition',
    duration: '3 Days / 2 Nights',
    difficulty: 'Moderate',
    altitude: '2,750 m',
    price: 'Price on Chat / Call',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80',
    highlights: ['Uhl river trout valley', 'Remote shepherd trails', 'All meals + dome tents', 'Return taxi pickup included'],
  },
]

export const CAMP_PACKAGES = [
  {
    id: 'billing-sunset-camp',
    title: 'Billing Top Sunset Camp',
    location: 'Near Takeoff Point (2,400 m)',
    price: 'Price on Chat / Call',
    capacity: '2–3 Guests per Tent',
    image: '/images/camping-real.jpg',
    includes: ['Weatherproof Alpine Tent', 'Bonfire & Acoustic Music', 'Dinner + Morning Tea & Breakfast', 'Front-row Valley Sunset View'],
  },
  {
    id: 'rajgundha-riverside',
    title: 'Rajgundha Riverside Forest Camp',
    location: 'Rajgundha Valley (2,650 m)',
    price: 'Price on Chat / Call',
    capacity: '2–4 Guests per Tent',
    image: 'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?auto=format&fit=crop&w=1000&q=80',
    includes: ['Cozy Sleeping Bags & Mats', 'Himachali Dham / Home-cooked Meals', 'Guided Stargazing Session', 'Riverside Morning Walk'],
  },
  {
    id: 'luxury-dome-bir',
    title: 'Bir Meadow Luxury Glamping',
    location: 'Bir Landing Zone (1,520 m)',
    price: 'Price on Chat / Call',
    capacity: '2 Guests (Private Dome)',
    image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1000&q=80',
    includes: ['Private Attached Washroom', 'Warm Bedding & Electric Kettle', 'Garden Sit-out & Bonfire', 'Walking Distance to Cafes'],
  },
]

export const PARAGLIDING_PACKAGES = [
  {
    id: 'classic-tandem',
    title: 'Classic Tandem Flight',
    flightTime: '15 – 20 Minutes',
    altitude: '2,400 m → 1,400 m',
    price: 'Price on Chat / Call',
    badge: 'Most Popular',
    image: '/images/paragliding-real.jpg',
    includes: ['Certified Pilot (10+ yrs exp)', 'Takeoff Transport from Bir', 'Safety Helmet & Harness', 'Smooth Landing at Bir Chowgan'],
  },
  {
    id: 'crosscountry',
    title: 'Thermal Cross-Country Flight',
    flightTime: '30 – 45 Minutes',
    altitude: 'Up to 3,200 m Cloudbase',
    price: 'Price on Chat / Call',
    badge: 'Pro Experience',
    image: 'https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=1000&q=80',
    includes: ['Extended Thermal Soaring', 'High-Altitude Valley Views', 'GoPro 4K Footage Included', 'Priority Morning/Afternoon Slot'],
  },
  {
    id: 'acro-gopro',
    title: 'Acro Thrill + 360° Video Pack',
    flightTime: '20 – 25 Minutes',
    altitude: '2,400 m Takeoff',
    price: 'Price on Chat / Call',
    badge: 'Adrenaline',
    image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1000&q=80',
    includes: ['Wingovers & Spiral Maneuvers', 'GoPro Hero + Selfie Stick', 'Instant Mobile Transfer', 'Pickup & Drop Included'],
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'img-dzire-gogo',
    type: 'image',
    category: 'Taxi & Fleet',
    title: 'GoGo Tour & Travel — Swift Dzire with Roof Carrier',
    src: '/images/gallery-dzire-gogo.jpg',
  },
  {
    id: 'img-para-peaks',
    type: 'image',
    category: 'Paragliding',
    title: 'High-Altitude Thermal Flight — Dhauladhar Peaks',
    src: '/images/gallery-paragliding-peaks.jpg',
  },
  {
    id: 'img-camp-sunset',
    type: 'image',
    category: 'Camping',
    title: 'Golden Sunset Ridge Camp — Billing Top',
    src: '/images/gallery-camp-sunset.jpg',
  },
  {
    id: 'img-trek-peak',
    type: 'image',
    category: 'Trekking',
    title: 'Highland Stone Trail & Snow Peak Ascent',
    src: '/images/gallery-trek-peak.jpg',
  },
  {
    id: 'img-dzire-wheel',
    type: 'image',
    category: 'Taxi & Fleet',
    title: 'Hill-Ready Suzuki Swift Dzire — Bir Billing',
    src: '/images/gallery-dzire-wheel.jpg',
  },
  {
    id: 'img-fleet-1',
    type: 'image',
    category: 'Taxi & Fleet',
    title: 'All-Terrain Hill Grip — Bir Billing',
    src: '/images/gogo-alto-bir.jpg',
  },
  {
    id: 'img-fleet-2',
    type: 'image',
    category: 'Taxi & Fleet',
    title: 'Local Expert Drivers on Duty',
    src: '/images/gogo-driver-bir.jpg',
  },
  {
    id: 'img-fleet-real',
    type: 'image',
    category: 'Taxi & Fleet',
    title: 'GOGO Full Mountain Fleet — Bir Billing',
    src: '/images/taxi-fleet-real.jpg',
  },
  {
    id: 'img-para-1',
    type: 'image',
    category: 'Paragliding',
    title: 'Tandem Flight Above Bir Billing',
    src: '/images/paragliding-real.jpg',
  },
  {
    id: 'img-para-2',
    type: 'image',
    category: 'Paragliding',
    title: 'Soaring Above Kangra Valley',
    src: 'https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'img-trek-1',
    type: 'image',
    category: 'Trekking',
    title: 'Guided Himalayan Valley Trek',
    src: '/images/trekking-real.jpg',
  },
  {
    id: 'img-trek-2',
    type: 'image',
    category: 'Trekking',
    title: 'Hanumangarh Snowline Trail',
    src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'img-camp-1',
    type: 'image',
    category: 'Camping',
    title: 'Starlight Bonfire & Moonlit Camp',
    src: '/images/camping-real.jpg',
  },
  {
    id: 'img-camp-2',
    type: 'image',
    category: 'Camping',
    title: 'Morning Coffee Outside the Tent',
    src: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1200&q=80',
  },
]

export const FAQ_ITEMS = [
  {
    id: 'para-best-time',
    category: 'Paragliding',
    q: 'What is the best time for Paragliding in Bir Billing?',
    a: 'March to June and September to November offer the cleanest thermals and clearest Dhauladhar mountain views. Flights operate daily between 7:00 AM and 5:00 PM depending on wind conditions.',
  },
  {
    id: 'para-experience',
    category: 'Paragliding',
    q: 'Do I need any prior experience for Tandem Paragliding?',
    a: 'No experience is required at all. Your government-certified tandem pilot handles the entire takeoff, flight, and landing. You only need to take a few running steps at Billing Takeoff (2,400m) and wear closed shoes.',
  },
  {
    id: 'para-weight',
    category: 'Paragliding',
    q: 'What are the age and weight limits for Paragliding?',
    a: 'Flyers generally between 14 to 65 years old and 30 kg to 95 kg can fly safely. For flyers above 90 kg, the pilot checks wind speed on-site for a safe takeoff.',
  },
  {
    id: 'para-gopro',
    category: 'Paragliding',
    q: 'Is GoPro video included in the Paragliding package?',
    a: 'Our Cross-Country and Acro packages include GoPro 4K footage. For the Classic Tandem flight, GoPro video can be added on-site or while booking, and raw clips are transferred directly to your phone after landing.',
  },
  {
    id: 'taxi-fares',
    category: 'Taxi & Transfers',
    q: 'How can I check taxi fares from Bir?',
    a: 'All taxi fares are shared directly on WhatsApp chat or phone call (+91 82788 86495) based on your route, vehicle choice, and travel dates. Message or call us anytime for an instant quote.',
  },
  {
    id: 'taxi-airport',
    category: 'Taxi & Transfers',
    q: 'Do you provide 24/7 pickup from Kangra Airport or Pathankot?',
    a: 'Yes! Our Swift Dzire, Maruti Alto, and 7-seater Maruti Eeco cabs operate 24/7 for Kangra Airport (Gaggal), Pathankot Railway Station, Dharamshala, Chandigarh, and Delhi pickups.',
  },
  {
    id: 'trek-beginners',
    category: 'Trekking',
    q: 'Which trek is best for beginners in Bir Billing?',
    a: 'The Gunehar Waterfall & Monastery Trail (4 hours) and the Rajgundha Valley Trek (2D/1N) are beginner-friendly with scenic pine forests, river views, and local mountain guides.',
  },
  {
    id: 'camp-amenities',
    category: 'Camping',
    q: 'What is included in your Mountain Camping stays?',
    a: 'All camping packages include weatherproof alpine tents or luxury domes, cozy sleeping bags/bedding, evening bonfire, dinner, morning tea, and breakfast.',
  },
  {
    id: 'booking-advance',
    category: 'Booking & Safety',
    q: 'How do I book and what if weather cancels my flight?',
    a: 'You can book via our Contact page, Plan Trip builder, or directly on WhatsApp (+91 82788 86495). If a flight is cancelled due to weather/wind, we either reschedule your slot or refund 100% of the flight amount.',
  },
]
