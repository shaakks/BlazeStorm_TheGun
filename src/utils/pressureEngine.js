// ============================================
// Pressure Scoring Engine
// Pure functions — no side effects, no API calls
// ============================================

import {
  FLIGHT_THRESHOLDS,
  WEATHER_THRESHOLDS,
  DUST_STORM_CODE,
  PRESSURE_WEIGHTS,
  ALERT_LEVELS,
} from './constants.js';

/**
 * Calculate flight pressure score (0-100) based on number of arrivals
 * in the last 2 hours across both airports
 */
export function calcFlightScore(flightCount) {
  for (const t of FLIGHT_THRESHOLDS) {
    if (flightCount <= t.max) return t.score;
  }
  return 90; // fallback
}

/**
 * Calculate weather pressure score (0-100) based on temperature and conditions
 * @param {number} tempC — temperature in Celsius
 * @param {number} weatherCode — OWM weather condition code
 */
export function calcWeatherScore(tempC, weatherCode) {
  // Dust storm is always max severity
  if (weatherCode === DUST_STORM_CODE) return 100;

  if (tempC >= WEATHER_THRESHOLDS.VERY_HOT_MAX) return 100;
  if (tempC >= WEATHER_THRESHOLDS.HOT_MAX) return 70;
  if (tempC >= WEATHER_THRESHOLDS.NORMAL_MAX) return 40;
  return 10;
}

/**
 * Combine flight + weather into a single corridor pressure score (0-100)
 */
export function calcCorridorPressure(flightScore, weatherScore) {
  const raw = (flightScore * PRESSURE_WEIGHTS.flight) + (weatherScore * PRESSURE_WEIGHTS.weather);
  return Math.round(Math.min(100, Math.max(0, raw)));
}

/**
 * Get the alert level object for a given pressure score
 */
export function getAlertLevel(pressure) {
  for (const level of ALERT_LEVELS) {
    if (pressure <= level.max) return level;
  }
  return ALERT_LEVELS[ALERT_LEVELS.length - 1]; // Critical fallback
}

/**
 * All-in-one: compute everything from raw inputs
 */
export function computeFullPressure({ flightCount, tempC, weatherCode }) {
  const flightScore = calcFlightScore(flightCount);
  const weatherScore = calcWeatherScore(tempC, weatherCode);
  const corridorPressure = calcCorridorPressure(flightScore, weatherScore);
  const alertLevel = getAlertLevel(corridorPressure);

  return {
    flightScore,
    weatherScore,
    corridorPressure,
    alertLevel,
  };
}
