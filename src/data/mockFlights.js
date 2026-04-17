// ============================================
// Mock Flight Data — realistic Umrah corridor traffic
// Used as fallback when OpenSky API is unavailable
// ============================================

const now = Math.floor(Date.now() / 1000);
const HOUR = 3600;

// Realistic flight data for Jeddah (OEJN) — heavy Umrah traffic
export const mockJeddahFlights = [
  { callsign: 'SVA 302', origin: 'OERK', arrivalTime: now - 20 * 60, airline: 'Saudia' },
  { callsign: 'SVA 118', origin: 'OEDF', arrivalTime: now - 35 * 60, airline: 'Saudia' },
  { callsign: 'MSR 687', origin: 'HECA', arrivalTime: now - 45 * 60, airline: 'EgyptAir' },
  { callsign: 'PIA 743', origin: 'OPLA', arrivalTime: now - 50 * 60, airline: 'PIA' },
  { callsign: 'ETH 501', origin: 'HAAB', arrivalTime: now - 55 * 60, airline: 'Ethiopian' },
  { callsign: 'THY 100', origin: 'LTFM', arrivalTime: now - 60 * 60, airline: 'Turkish' },
  { callsign: 'GFA 153', origin: 'OBBI', arrivalTime: now - 65 * 60, airline: 'Gulf Air' },
  { callsign: 'UAE 803', origin: 'OMDB', arrivalTime: now - 70 * 60, airline: 'Emirates' },
  { callsign: 'QTR 480', origin: 'OTHH', arrivalTime: now - 80 * 60, airline: 'Qatar Airways' },
  { callsign: 'SVA 456', origin: 'VABB', arrivalTime: now - 85 * 60, airline: 'Saudia' },
  { callsign: 'FDB 921', origin: 'OMDB', arrivalTime: now - 90 * 60, airline: 'FlyDubai' },
  { callsign: 'BIA 210', origin: 'OPSB', arrivalTime: now - 95 * 60, airline: 'Biman' },
  { callsign: 'SVA 788', origin: 'WIII', arrivalTime: now - 100 * 60, airline: 'Saudia' },
  { callsign: 'NAS 202', origin: 'OEJN', arrivalTime: now - 105 * 60, airline: 'Flynas' },
  { callsign: 'PAL 890', origin: 'RPLL', arrivalTime: now - 110 * 60, airline: 'Philippine' },
  { callsign: 'MAS 744', origin: 'WMKK', arrivalTime: now - 115 * 60, airline: 'Malaysia' },
];

// Madinah (OEMA) — lighter but still significant
export const mockMadinahFlights = [
  { callsign: 'SVA 500', origin: 'OERK', arrivalTime: now - 25 * 60, airline: 'Saudia' },
  { callsign: 'THY 104', origin: 'LTFM', arrivalTime: now - 40 * 60, airline: 'Turkish' },
  { callsign: 'MSR 641', origin: 'HECA', arrivalTime: now - 55 * 60, airline: 'EgyptAir' },
  { callsign: 'PIA 755', origin: 'OPKC', arrivalTime: now - 70 * 60, airline: 'PIA' },
  { callsign: 'NAS 310', origin: 'OEDF', arrivalTime: now - 90 * 60, airline: 'Flynas' },
  { callsign: 'SVA 512', origin: 'VABB', arrivalTime: now - 100 * 60, airline: 'Saudia' },
];

// Combined count for scoring
export const mockTotalFlightCount = mockJeddahFlights.length + mockMadinahFlights.length;
