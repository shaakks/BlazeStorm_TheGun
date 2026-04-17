// ============================================
// Route Congestion — derived from pressure score
// Mock for now, swap in Google/HERE API later
// ============================================

/**
 * Get road congestion level from corridor pressure.
 * Returns { level, color, label, ratio }
 *   ratio: 0-1 where 1 = fully jammed
 */
export function getRoadCongestion(pressure) {
  if (pressure >= 80) return { level: 'severe', color: '#ef4444', weight: 7, label: 'Severe Congestion', ratio: 0.9, icon: '🔴' };
  if (pressure >= 60) return { level: 'heavy', color: '#f97316', weight: 5, label: 'Heavy Traffic', ratio: 0.65, icon: '🟠' };
  if (pressure >= 30) return { level: 'moderate', color: '#eab308', weight: 4, label: 'Moderate Traffic', ratio: 0.4, icon: '🟡' };
  return { level: 'light', color: '#22c55e', weight: 3, label: 'Flowing Freely', ratio: 0.1, icon: '🟢' };
}

/**
 * Get train occupancy from flight arrivals.
 * Logic: more flights = more pilgrims = fuller trains.
 * This is an estimation — in production, scrape SRO booking page.
 */
export function getTrainOccupancy(totalFlights) {
  if (totalFlights >= 35) return { pct: 95, label: 'Almost Full', color: '#ef4444', icon: '🔴' };
  if (totalFlights >= 25) return { pct: 80, label: 'High Demand', color: '#f97316', icon: '🟠' };
  if (totalFlights >= 15) return { pct: 55, label: 'Moderate', color: '#eab308', icon: '🟡' };
  if (totalFlights >= 5) return { pct: 30, label: 'Available', color: '#22c55e', icon: '🟢' };
  return { pct: 10, label: 'Empty', color: '#22c55e', icon: '🟢' };
}
