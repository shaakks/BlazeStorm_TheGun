// ============================================
// Pilgrimage Corridor Watch — Constants
// ============================================

// --- Airport & City Coordinates ---
export const LOCATIONS = {
  OEJN: { name: 'Jeddah Airport (OEJN)', lat: 21.6796, lng: 39.1565, type: 'airport' },
  OEMA: { name: 'Madinah Airport (OEMA)', lat: 24.5532, lng: 39.7050, type: 'airport' },
  MAKKAH: { name: 'Makkah', lat: 21.4225, lng: 39.8262, type: 'city' },
  MADINAH: { name: 'Madinah', lat: 24.4686, lng: 39.6142, type: 'city' },
  JEDDAH: { name: 'Jeddah', lat: 21.5433, lng: 39.1728, type: 'city' },
};

// Corridor polyline (simplified) — same route as Highway 15
export const CORRIDOR_PATH = [
  [21.4225, 39.8262],  // Makkah
  [21.5433, 39.1728],  // Jeddah
  [22.4000, 39.0833],  // KAEC / Rabigh
  [23.4000, 39.2500],  // Badr area
  [24.4686, 39.6142],  // Madinah
];

// Map default view — centered between Makkah & Madinah
export const MAP_CENTER = [22.95, 39.45];
export const MAP_ZOOM = 7;

// --- API Config ---
// Paste your OpenWeatherMap key here
export const OWM_API_KEY = '19d3ff22a73e66c43d6dba541a32b69f';
export const OWM_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const OPENSKY_BASE_URL = 'https://opensky-network.org/api/flights/arrival';

// --- Pressure Scoring Thresholds ---
export const FLIGHT_THRESHOLDS = [
  { max: 5, score: 10 },
  { max: 15, score: 30 },
  { max: 30, score: 60 },
  { max: Infinity, score: 90 },
];

export const WEATHER_THRESHOLDS = {
  NORMAL_MAX: 35,    // below this = score 10
  HOT_MAX: 40,       // 35-40 = score 40
  VERY_HOT_MAX: 45,  // 40-45 = score 70
  // above 45 or dust storm = score 100
};

export const DUST_STORM_CODE = 761;

export const PRESSURE_WEIGHTS = {
  flight: 0.6,
  weather: 0.4,
};

export const ALERT_LEVELS = [
  { max: 30, level: 'Normal', color: '#22c55e', bg: 'bg-green-600', message: 'Corridor clear — conditions are normal' },
  { max: 60, level: 'Elevated', color: '#eab308', bg: 'bg-yellow-600', message: 'Moderate congestion — expect delays on the corridor' },
  { max: 80, level: 'High', color: '#f97316', bg: 'bg-orange-600', message: 'High pressure — consider adjusting travel timing' },
  { max: 100, level: 'Critical', color: '#ef4444', bg: 'bg-red-600', message: 'ALERT: Corridor at critical capacity — take precautions' },
];

// --- Transport Routes ---

// Haramain High-Speed Railway: Makkah → Jeddah → KAEC → Madinah
// Runs in median of Haramain road (Highway 40). Confirmed station coords.
export const HARAMAIN_RAIL_COORDS = [
  [21.4177, 39.7872],  // Makkah station (Rusayfah district)
  [21.4600, 39.6500],  // Makkah → Jeddah section
  [21.5170, 39.2480],  // Jeddah Al-Sulaymaniyah station
  [21.6796, 39.1565],  // Branch: Jeddah KAIA airport station
  [21.7500, 39.0900],  // North Jeddah, heading north
  [22.0000, 39.0700],  // Coastal stretch
  [22.2833, 39.1000],  // Thuwal area
  [22.4000, 39.0833],  // KAEC station
  [22.7500, 39.1000],  // North of KAEC, curving northeast
  [23.1000, 39.2000],  // Desert section
  [23.5000, 39.3500],  // Badr region
  [23.9000, 39.5000],  // Approaching Madinah
  [24.2500, 39.5800],  // Madinah suburbs
  [24.4710, 39.6997],  // Madinah station (Al-Hadra district)
];

// Haramain Expressway (Highway 40): Makkah → Jeddah → coast → inland → Madinah
// This is the main pilgrim road. Follows same corridor as the railway.
export const HIGHWAY_15_COORDS = [
  [21.3891, 39.8500],  // Makkah (western exit)
  [21.4200, 39.7500],  // Makkah ring road, heading west
  [21.5000, 39.5500],  // Al-Hajar interchange area
  [21.5600, 39.4000],  // Eastern Jeddah approach
  [21.5433, 39.2500],  // Central Jeddah
  [21.5433, 39.1728],  // Jeddah city center
  [21.6200, 39.1200],  // North Jeddah (Obhur)
  [21.7500, 39.0900],  // Jeddah/KAIA area, heading north
  [21.9500, 39.0700],  // South of Thuwal
  [22.2833, 39.1000],  // Thuwal / KAUST coastal area
  [22.4000, 39.0833],  // KAEC / Rabigh (coast)
  [22.7000, 39.0800],  // North Rabigh, coast curves inland
  [23.0000, 39.1500],  // Road turns northeast toward Madinah
  [23.4000, 39.2500],  // Badr area (inland)
  [23.7000, 39.3500],  // Desert stretch northeast
  [24.0500, 39.4500],  // Southern Madinah approach
  [24.2500, 39.5200],  // Madinah outskirts
  [24.4686, 39.6142],  // Madinah city center
];

// Rail station markers (confirmed coordinates)
export const RAIL_STATIONS = [
  { name: 'Makkah Station', lat: 21.4177, lng: 39.7872 },
  { name: 'Jeddah (Al-Sulaymaniyah)', lat: 21.5170, lng: 39.2480 },
  { name: 'Jeddah Airport (KAIA)', lat: 21.6796, lng: 39.1565 },
  { name: 'KAEC Station', lat: 22.4000, lng: 39.0833 },
  { name: 'Madinah Station', lat: 24.4710, lng: 39.6997 },
];

// --- Transport Info (static) ---
export const TRANSPORT_INFO = {
  haramainRail: {
    name: 'Haramain High-Speed Railway',
    icon: '🚄',
    operator: 'Saudi Railways (SRO)',
    maxSpeed: '300 km/h',
    stations: ['Makkah', 'Jeddah Airport', 'KAEC', 'Madinah'],
    routes: [
      { from: 'Makkah', to: 'Jeddah Airport', time: '~35 min', price: '50–75 SAR' },
      { from: 'Jeddah Airport', to: 'Madinah', time: '~1h 40m', price: '100–200 SAR' },
      { from: 'Makkah', to: 'Madinah', time: '~2h 20m', price: '150–300 SAR' },
    ],
    frequency: '12–20 trains/day (more during Hajj)',
    note: 'Fastest option. Makkah station requires valid Umrah/Hajj permit.',
  },
  saptcoBus: {
    name: 'SAPTCO Bus',
    icon: '🚌',
    operator: 'Saudi Public Transport Co.',
    routes: [
      { from: 'Makkah', to: 'Jeddah', time: '~1 hr', price: '20–35 SAR' },
      { from: 'Jeddah', to: 'Madinah', time: '~4–5 hrs', price: '80–120 SAR' },
      { from: 'Makkah', to: 'Madinah', time: '~5–6 hrs', price: '100–140 SAR' },
    ],
    frequency: 'Hourly during peak pilgrimage season',
    booking: 'SAPTCO app or terminal counters',
    note: 'Budget option. AC coaches, rest stops included.',
  },
  taxi: {
    name: 'Taxi / Ride-Hailing',
    icon: '🚕',
    providers: ['Careem', 'Uber', 'InDrive', 'Local taxis'],
    routes: [
      { from: 'Jeddah', to: 'Makkah', time: '~1 hr', price: '100–200 SAR' },
      { from: 'Jeddah', to: 'Madinah', time: '~4 hrs', price: '500–800 SAR' },
      { from: 'Makkah', to: 'Madinah', time: '~5 hrs', price: '600–900 SAR' },
    ],
    note: 'Prices surge 2–4× during Hajj. Careem is most common in KSA.',
  },
};

// --- Airport → City Transfer Routes ---
export const TRANSFER_ROUTES = [
  {
    id: 'oejn-makkah',
    name: 'Jeddah Airport → Makkah',
    coords: [
      [21.6796, 39.1565],  // OEJN
      [21.6300, 39.2200],
      [21.5700, 39.3500],
      [21.5100, 39.5200],
      [21.4600, 39.6800],
      [21.4225, 39.8262],  // Makkah
    ],
    color: '#a78bfa', // purple
    options: [
      { mode: '🚄 Haramain Rail', time: '~35 min', price: '50–75 SAR', note: 'Fastest. Train station is inside the airport.' },
      { mode: '🚌 SAPTCO Bus', time: '~1.5 hrs', price: '25–35 SAR', note: 'Buses depart from Terminal 1.' },
      { mode: '🚕 Taxi / Careem', time: '~1 hr', price: '100–200 SAR', note: 'Available outside arrivals. Negotiate before boarding.' },
    ],
  },
  {
    id: 'oema-madinah',
    name: 'Madinah Airport → Madinah City',
    coords: [
      [24.5532, 39.7050],  // OEMA
      [24.5200, 39.6800],
      [24.4900, 39.6500],
      [24.4686, 39.6142],  // Madinah
    ],
    color: '#a78bfa',
    options: [
      { mode: '🚌 Airport Shuttle', time: '~20 min', price: '15 SAR', note: 'Runs every 30 min to central Madinah.' },
      { mode: '🚕 Taxi / Careem', time: '~15 min', price: '30–50 SAR', note: 'Short ride. Fixed-price taxis available at rank.' },
      { mode: '🚐 Hotel Transfer', time: '~20 min', price: 'Free–50 SAR', note: 'Many hotels near Al-Haram offer free pickup. Call ahead.' },
    ],
  },
];

// --- Points of Interest ---
export const POINTS_OF_INTEREST = [
  // Makkah
  { name: 'Masjid al-Haram', lat: 21.4225, lng: 39.8262, emoji: '🕋', city: 'Makkah', category: 'holy', description: 'The holiest mosque in Islam. Houses the Kaaba.' },
  { name: 'Jabal al-Noor', lat: 21.4574, lng: 39.8583, emoji: '⛰️', city: 'Makkah', category: 'historical', description: 'Mountain housing the Cave of Hira, where the first Quran revelation was received.' },
  { name: 'Mina', lat: 21.4134, lng: 39.8931, emoji: '⛺', city: 'Makkah', category: 'holy', description: 'Tent city for Hajj pilgrims. Site of the stoning ritual.' },
  { name: 'Arafat', lat: 21.3549, lng: 39.9842, emoji: '🏔️', city: 'Makkah', category: 'holy', description: 'Mount Arafat — the most important day of Hajj is spent here.' },
  { name: 'Abraj Al-Bait Clock Tower', lat: 21.4190, lng: 39.8264, emoji: '🏗️', city: 'Makkah', category: 'landmark', description: 'Tallest clock tower in the world. Hotels, shopping, and dining complex.' },
  { name: 'Zamzam Well', lat: 21.4226, lng: 39.8263, emoji: '💧', city: 'Makkah', category: 'holy', description: 'Sacred well within Masjid al-Haram. Water available for pilgrims.' },

  // Madinah
  { name: 'Masjid an-Nabawi', lat: 24.4672, lng: 39.6112, emoji: '🕌', city: 'Madinah', category: 'holy', description: "The Prophet's Mosque. Second holiest site in Islam." },
  { name: 'Quba Mosque', lat: 24.4396, lng: 39.6172, emoji: '🕌', city: 'Madinah', category: 'holy', description: 'First mosque built in Islam. Praying here equals one Umrah in reward.' },
  { name: 'Jannat al-Baqi', lat: 24.4673, lng: 39.6147, emoji: '🌿', city: 'Madinah', category: 'historical', description: 'Ancient cemetery where many companions of the Prophet are buried.' },
  { name: 'Mount Uhud', lat: 24.5007, lng: 39.6150, emoji: '⛰️', city: 'Madinah', category: 'historical', description: 'Site of the Battle of Uhud. Important Islamic historical site.' },
  { name: 'Qiblatain Mosque', lat: 24.4801, lng: 39.5945, emoji: '🕌', city: 'Madinah', category: 'holy', description: 'The mosque where the Qibla direction was changed from Jerusalem to Makkah.' },

  // Jeddah
  { name: 'Al-Rahma Mosque', lat: 21.5030, lng: 39.1530, emoji: '🕌', city: 'Jeddah', category: 'landmark', description: 'The floating mosque — built on pillars over the Red Sea.' },
  { name: 'Jeddah Corniche', lat: 21.5600, lng: 39.1050, emoji: '🌊', city: 'Jeddah', category: 'leisure', description: '30km coastal waterfront. Parks, sculptures, restaurants, Red Sea views.' },
  { name: 'Al Balad (Old Jeddah)', lat: 21.4850, lng: 39.1860, emoji: '🏛️', city: 'Jeddah', category: 'historical', description: 'UNESCO World Heritage Site. Historic coral-stone buildings and souks.' },
  { name: 'King Fahd Fountain', lat: 21.5083, lng: 39.1506, emoji: '⛲', city: 'Jeddah', category: 'landmark', description: "World's tallest fountain. Visible from across Jeddah. Best viewed at night." },
];

// --- Prayer Time Approximations (Makkah, mid-April) ---
// These are approximate fixed times. For a hackathon demo this is fine.
// In production you'd use an API like Aladhan.
export const PRAYER_TIMES_APPROX = {
  Fajr: { hour: 4, minute: 28 },
  Sunrise: { hour: 5, minute: 50 },
  Dhuhr: { hour: 12, minute: 21 },
  Asr: { hour: 15, minute: 48 },
  Maghrib: { hour: 18, minute: 51 },
  Isha: { hour: 20, minute: 21 },
};
