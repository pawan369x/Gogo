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
    ratePerDay: '₹2,600 / day',
    baseTransfer: '₹1,200+',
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
    ratePerDay: '₹1,900 / day',
    baseTransfer: '₹900+',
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
    ratePerDay: '₹3,200 / day',
    baseTransfer: '₹1,600+',
    luggage: '5 Large Bags + Gear',
    idealFor: 'Families, Trekking Groups & Paragliding Pilots',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80',
    features: ['Spacious 7-Seater Cabin', 'Roof Carrier Available', 'Group Tour Ready', '24/7 Outstation Support'],
  },
]

export const TAXI_ROUTES = [
  { from: 'Bir', to: 'Baijnath', distance: '13 km', time: '25 mins', price: '₹600' },
  { from: 'Bir', to: 'Billing Takeoff (2,400m)', distance: '14 km', time: '35 mins', price: '₹700' },
  { from: 'Bir', to: 'Joginder Nagar', distance: '25 km', time: '45 mins', price: '₹1,000' },
  { from: 'Bir', to: 'Palampur', distance: '32 km', time: '55 mins', price: '₹1,200' },
  { from: 'Bir', to: 'Barot Valley', distance: '52 km', time: '1 hr 45 mins', price: '₹2,000' },
  { from: 'Bir', to: 'Dharamshala / McLeodganj', distance: '65 km', time: '2 hrs', price: '₹2,200' },
  { from: 'Bir', to: 'Kangra Airport (Gaggal)', distance: '68 km', time: '1 hr 50 mins', price: '₹2,500' },
  { from: 'Bir', to: 'Pathankot Railway Station', distance: '145 km', time: '3 hrs 45 mins', price: '₹4,500' },
  { from: 'Bir', to: 'Chandigarh (One-Way)', distance: '290 km', time: '7 hrs 30 mins', price: '₹7,500' },
]

export const TREK_PACKAGES = [
  {
    id: 'rajgundha',
    title: 'Rajgundha Valley Trek',
    duration: '2 Days / 1 Night',
    difficulty: 'Easy – Moderate',
    altitude: '2,650 m',
    price: '₹2,800 / person',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
    highlights: ['Billing to Rajgundha pine trail', 'Riverside bonfire & dinner', 'Dhauladhar panoramic sunrise', 'Certified local mountain guide'],
  },
  {
    id: 'hanumangarh',
    title: 'Hanumangarh Peak Summit',
    duration: '1 Day (6–7 hrs)',
    difficulty: 'Moderate – Challenging',
    altitude: '3,200 m',
    price: '₹1,650 / person',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
    highlights: ['360° snow-clad Dhauladhar views', 'Ancient hilltop temple', 'Rhododendron & oak forests', 'Packed trail lunch included'],
  },
  {
    id: 'waterfall-walk',
    title: 'Gunehar Waterfall & Monastery Trail',
    duration: 'Half Day (4 hrs)',
    difficulty: 'Easy (All Ages)',
    altitude: '1,600 m',
    price: '₹950 / person',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80',
    highlights: ['Hidden waterfall dip', 'Chokling & Sherabling monasteries', 'Village tea-house stop', 'Ideal morning warm-up walk'],
  },
  {
    id: 'barot-ridge',
    title: 'Billing to Barot Ridge Expedition',
    duration: '3 Days / 2 Nights',
    difficulty: 'Moderate',
    altitude: '2,750 m',
    price: '₹4,900 / person',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80',
    highlights: ['Uhl river trout valley', 'Remote shepherd trails', 'All meals + dome tents', 'Return taxi pickup included'],
  },
]

export const CAMP_PACKAGES = [
  {
    id: 'billing-sunset-camp',
    title: 'Billing Top Sunset Camp',
    location: 'Near Takeoff Point (2,400 m)',
    price: '₹1,800 / night',
    capacity: '2–3 Guests per Tent',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1000&q=80',
    includes: ['Weatherproof Alpine Tent', 'Bonfire & Acoustic Music', 'Dinner + Morning Tea & Breakfast', 'Front-row Valley Sunset View'],
  },
  {
    id: 'rajgundha-riverside',
    title: 'Rajgundha Riverside Forest Camp',
    location: 'Rajgundha Valley (2,650 m)',
    price: '₹2,100 / night',
    capacity: '2–4 Guests per Tent',
    image: 'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?auto=format&fit=crop&w=1000&q=80',
    includes: ['Cozy Sleeping Bags & Mats', 'Himachali Dham / Home-cooked Meals', 'Guided Stargazing Session', 'Riverside Morning Walk'],
  },
  {
    id: 'luxury-dome-bir',
    title: 'Bir Meadow Luxury Glamping',
    location: 'Bir Landing Zone (1,520 m)',
    price: '₹3,200 / night',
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
    price: '₹3,000 / person',
    badge: 'Most Popular',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
    includes: ['Certified Pilot (10+ yrs exp)', 'Takeoff Transport from Bir', 'Safety Helmet & Harness', 'Smooth Landing at Bir Chowgan'],
  },
  {
    id: 'crosscountry',
    title: 'Thermal Cross-Country Flight',
    flightTime: '30 – 45 Minutes',
    altitude: 'Up to 3,200 m Cloudbase',
    price: '₹4,800 / person',
    badge: 'Pro Experience',
    image: 'https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=1000&q=80',
    includes: ['Extended Thermal Soaring', 'High-Altitude Valley Views', 'GoPro 4K Footage Included', 'Priority Morning/Afternoon Slot'],
  },
  {
    id: 'acro-gopro',
    title: 'Acro Thrill + 360° Video Pack',
    flightTime: '20 – 25 Minutes',
    altitude: '2,400 m Takeoff',
    price: '₹3,800 / person',
    badge: 'Adrenaline',
    image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1000&q=80',
    includes: ['Wingovers & Spiral Maneuvers', 'GoPro Hero + Selfie Stick', 'Instant Mobile Transfer', 'Pickup & Drop Included'],
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'img-fleet-1',
    type: 'image',
    category: 'Taxi & Fleet',
    title: 'All-Terrain Hill Grip — Bir Billing',
    src: 'frames/040.webp',
  },
  {
    id: 'img-fleet-2',
    type: 'image',
    category: 'Taxi & Fleet',
    title: 'Local Expert Drivers on Duty',
    src: 'frames/260.webp',
  },
  {
    id: 'img-fleet-3',
    type: 'image',
    category: 'Taxi & Fleet',
    title: 'Scenic Bir Landing Site Arrival',
    src: 'frames/480.webp',
  },
  {
    id: 'img-fleet-4',
    type: 'image',
    category: 'Taxi & Fleet',
    title: 'GOGO Fleet at Bir Chowgan',
    src: 'frames/540.webp',
  },
  {
    id: 'img-para-1',
    type: 'image',
    category: 'Paragliding',
    title: 'Golden Hour Takeoff at Billing (2,400m)',
    src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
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
    title: 'Dhauladhar Ridge Morning Mist',
    src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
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
    title: 'Starlight Bonfire at Rajgundha',
    src: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=80',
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
    q: 'What are your fixed taxi fares from Bir?',
    a: 'Bir to Baijnath (13 km) is ₹600, Bir to Billing Takeoff is ₹700, Bir to Palampur is ₹1,200, Bir to Dharamshala is ₹2,200, and Bir to Kangra Airport (Gaggal) is ₹2,500. Full route fares are listed on our Taxi page.',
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
